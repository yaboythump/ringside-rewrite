import Foundation
import SwiftUI
import WidgetKit

/// Keeps a copy of every capsule in the app's private iCloud Drive folder, so capsules
/// survive deleting the app or moving to a new iPhone. The folder isn't shown in the
/// Files app, and capsules still can't be opened early.
@MainActor
final class CloudBackup: ObservableObject {
    static let shared = CloudBackup()
    static let containerID = "iCloud.com.ctnetworkstudios.capsuleduo"
    static let enabledKey = "iCloudBackup"

    enum Status: Equatable {
        case off, checking, unavailable, upToDate, working(String), failed(String)
    }

    @Published private(set) var status: Status = .checking
    @Published private(set) var lastBackup: Date? = UserDefaults.standard.object(forKey: "iCloudLastBackup") as? Date

    private weak var store: CapsuleStore?
    private var root: URL?
    private var cloudIdentity: NSObject?
    private var started = false
    private static let fileWork = BackupFileWork()
    private let pendingDeletionKey = "iCloudPendingCapsuleDeletions"

    var enabled: Bool {
        UserDefaults.standard.object(forKey: Self.enabledKey) as? Bool ?? true
    }

    /// Connects the store, restores anything missing from iCloud, then backs everything up.
    func start(with store: CapsuleStore) {
        self.store = store
        store.onChange = { [weak self] id, deleted in
            guard let self else { return }
            if deleted { self.queueDeletion(id) }
            Task { await self.changed(id: id, deleted: deleted) }
        }
        refreshWidgets()
        guard !started else { return }
        started = true
        Task { await connect(restoring: true) }
    }

    func setEnabled(_ on: Bool) {
        UserDefaults.standard.set(on, forKey: Self.enabledKey)
        if on {
            Task { await connect(restoring: true) }
        } else {
            status = .off
        }
    }

    /// Restores capsules found in iCloud that aren't on this iPhone. Returns how many came back.
    @discardableResult
    func restoreNow() async -> Int {
        guard await prepare(), let root, let store else { return 0 }
        status = .working("Looking in iCloud…")
        guard await flushDeletions(in: root) else { return 0 }
        let localRoot = store.root
        let local = Set(store.capsules.map(\.id.uuidString))
        let restored = await Self.fileWork.perform {
            Self.restore(from: root, into: localRoot, skipping: local)
        }
        if restored.restored > 0 { store.load() }
        status = restored.incomplete > 0 ? .failed("Some memories couldn’t be restored. Their backup files were preserved; try again.") : .upToDate
        refreshWidgets()
        return restored.restored
    }

    func backUpNow() async {
        guard await prepare(), let root, let store else { return }
        status = .working("Backing up…")
        let folders = store.capsules.map { store.folder(for: $0.id) }
        guard await flushDeletions(in: root) else { return }
        let success = await Self.fileWork.perform {
            folders.reduce(true) { Self.copy(folder: $1, into: root) && $0 }
        }
        if success { markBackedUp() } else { status = .failed("Backup incomplete. Try again.") }
    }

    // MARK: Private

    private func connect(restoring: Bool) async {
        guard enabled else { status = .off; return }
        if restoring { await restoreNow() }
        if case .failed = status { return }
        await backUpNow()
    }

    private func changed(id: UUID, deleted: Bool) async {
        refreshWidgets()
        if deleted { queueDeletion(id) }
        guard await prepare(), let root, let store else { return }
        guard await flushDeletions(in: root) else { return }
        let folder = store.folder(for: id)
        if !deleted {
            let success = await Self.fileWork.perform { Self.copy(folder: folder, into: root) }
            if success { markBackedUp() } else { status = .failed("Backup incomplete. Try again.") }
        }
    }

    private func queueDeletion(_ id: UUID) {
        var pending = Set(UserDefaults.standard.stringArray(forKey: pendingDeletionKey) ?? [])
        pending.insert(id.uuidString)
        UserDefaults.standard.set(Array(pending), forKey: pendingDeletionKey)
    }

    private func flushDeletions(in root: URL) async -> Bool {
        let pending = UserDefaults.standard.stringArray(forKey: pendingDeletionKey) ?? []
        for id in pending {
            let success = await Self.fileWork.perform {
                Self.coordinatedRemove(root.appendingPathComponent(id, isDirectory: true))
            }
            guard success else { status = .failed("Couldn’t update deleted memories in iCloud. Try again."); return false }
            var remaining = UserDefaults.standard.stringArray(forKey: pendingDeletionKey) ?? []
            remaining.removeAll { $0 == id }
            UserDefaults.standard.set(remaining, forKey: pendingDeletionKey)
        }
        return true
    }

    /// Finds the iCloud folder. False when backup is off, iCloud is signed out, or this is a test build.
    private func prepare() async -> Bool {
        guard enabled else { status = .off; return false }
        #if targetEnvironment(simulator)
        status = .unavailable
        return false
        #else
        if ProcessInfo.processInfo.arguments.contains("-CapsuleDemo") { status = .unavailable; return false }
        guard let identity = FileManager.default.ubiquityIdentityToken as? NSObject else { root = nil; cloudIdentity = nil; status = .unavailable; return false }
        if cloudIdentity?.isEqual(identity) != true { root = nil; cloudIdentity = identity }
        if let root { return FileManager.default.fileExists(atPath: root.path) }
        let id = Self.containerID
        let found = await Self.fileWork.perform { () -> URL? in
            guard let container = FileManager.default.url(forUbiquityContainerIdentifier: id) else { return nil }
            let folder = container.appendingPathComponent("Capsules", isDirectory: true)
            try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
            return folder
        }
        root = found
        if found == nil { status = .unavailable }
        return found != nil
        #endif
    }

    private func markBackedUp() {
        let now = Date()
        lastBackup = now
        UserDefaults.standard.set(now, forKey: "iCloudLastBackup")
        status = .upToDate
    }

    /// Updates the home and lock screen widgets.
    func refreshWidgets() {
        guard let store else { return }
        let now = Date()
        let sealed = store.capsules.filter { !$0.isOpened && !$0.canOpen(at: now) }
        let next = sealed.filter { $0.unlockDate != nil }.min { ($0.unlockDate ?? .distantFuture) < ($1.unlockDate ?? .distantFuture) }
        let ready = store.capsules.filter { !$0.isOpened && $0.unlockDate != nil && $0.canOpen(at: now) }.count
        let summary = WidgetSummary(nextTitle: next == nil ? nil : "Your next memory", nextDate: next?.unlockDate, nextFrom: nil,
                                    readyCount: ready, sealedCount: sealed.count,
                                    upcomingDates: sealed.compactMap(\.unlockDate).sorted())
        if summary.save() { WidgetCenter.shared.reloadAllTimelines() }
    }

    // MARK: File work (off the main thread)

    /// Copies a capsule folder into iCloud, skipping files that are already there unchanged.
    nonisolated private static func copy(folder: URL, into root: URL) -> Bool {
        let fm = FileManager.default
        let target = root.appendingPathComponent(folder.lastPathComponent, isDirectory: true)
        guard let files = try? fm.contentsOfDirectory(at: folder, includingPropertiesForKeys: [.fileSizeKey]) else { return false }
        do { try fm.createDirectory(at: target, withIntermediateDirectories: true) } catch { return false }
        var success = true
        for file in files {
            let destination = target.appendingPathComponent(file.lastPathComponent)
            if let a = try? fm.attributesOfItem(atPath: file.path), let b = try? fm.attributesOfItem(atPath: destination.path),
               (a[.size] as? Int) == (b[.size] as? Int),
               let changedA = a[.modificationDate] as? Date, let changedB = b[.modificationDate] as? Date, changedB >= changedA {
                continue
            }
            var coordinatorError: NSError?
            NSFileCoordinator().coordinate(writingItemAt: destination, options: .forReplacing, error: &coordinatorError) { url in
                do {
                    let data = try Data(contentsOf: file, options: .mappedIfSafe)
                    try data.write(to: url, options: [.atomic, .completeFileProtection])
                } catch { success = false }
            }
            if coordinatorError != nil { success = false }
        }
        return success
    }

    nonisolated private static func coordinatedRemove(_ url: URL) -> Bool {
        guard FileManager.default.fileExists(atPath: url.path) else { return true }
        var success = true
        var coordinatorError: NSError?
        NSFileCoordinator().coordinate(writingItemAt: url, options: .forDeleting, error: &coordinatorError) { url in
            do { try FileManager.default.removeItem(at: url) } catch { success = false }
        }
        return success && coordinatorError == nil
    }

    /// Downloads capsules from iCloud (waiting up to a minute) and copies them into the app.
    nonisolated private static func restore(from root: URL, into localRoot: URL, skipping local: Set<String>) -> (restored: Int, incomplete: Int) {
        let fm = FileManager.default
        guard let folders = try? fm.contentsOfDirectory(at: root, includingPropertiesForKeys: nil) else { return (0, 1) }
        let missing = folders.filter { UUID(uuidString: $0.lastPathComponent) != nil && !local.contains($0.lastPathComponent) }
        guard !missing.isEmpty else { return (0, 0) }

        func realFiles(in folder: URL) -> [URL] {
            let names = (try? fm.contentsOfDirectory(atPath: folder.path)) ?? []
            return names.map { name -> URL in
                // Files that haven't downloaded yet show up as ".name.icloud".
                if name.hasPrefix("."), name.hasSuffix(".icloud") {
                    return folder.appendingPathComponent(String(name.dropFirst().dropLast(".icloud".count)))
                }
                return folder.appendingPathComponent(name)
            }
        }

        for folder in missing {
            for file in realFiles(in: folder) { try? fm.startDownloadingUbiquitousItem(at: file) }
        }
        var restored = 0
        var invalid = 0
        var pending = missing
        let deadline = Date().addingTimeInterval(60)
        while !pending.isEmpty && Date() < deadline {
            pending = pending.filter { folder in
                let files = realFiles(in: folder)
                let ready = !files.isEmpty && files.allSatisfy { fm.fileExists(atPath: $0.path) }
                    && files.contains { $0.lastPathComponent == "capsule.json" }
                guard ready else { return true }
                guard let data = try? Data(contentsOf: folder.appendingPathComponent("capsule.json")),
                      data.count <= 1_048_576,
                      let capsule = try? JSONDecoder.capsule.decode(Capsule.self, from: data),
                      capsule.id.uuidString == folder.lastPathComponent,
                      (0...8).contains(capsule.photoCount), capsule.duration.isFinite, capsule.duration >= 0 else {
                    invalid += 1; return false
                }
                var required = Set(["capsule.json"] + (0..<capsule.photoCount).map { "photo-\($0).jpg" })
                if capsule.isWritten != true { required.insert(capsule.hasVideo ? "video.mov" : "voice.m4a") }
                let names = Set(files.map(\.lastPathComponent))
                guard required.isSubset(of: names) else { invalid += 1; return false }
                let destination = localRoot.appendingPathComponent(folder.lastPathComponent, isDirectory: true)
                let staging = localRoot.appendingPathComponent(".restore-\(UUID().uuidString)", isDirectory: true)
                var coordinatorError: NSError?
                var copied = false
                NSFileCoordinator().coordinate(readingItemAt: folder, options: [], error: &coordinatorError) { url in
                    do {
                        try fm.copyItem(at: url, to: staging)
                        for file in (try fm.contentsOfDirectory(at: staging, includingPropertiesForKeys: nil)) {
                            try fm.setAttributes([.protectionKey: FileProtectionType.complete], ofItemAtPath: file.path)
                        }
                        try fm.moveItem(at: staging, to: destination)
                        copied = true
                    } catch { try? fm.removeItem(at: staging) }
                }
                if copied && coordinatorError == nil { restored += 1 } else { invalid += 1 }
                return false
            }
            if !pending.isEmpty { Thread.sleep(forTimeInterval: 1) }
        }
        return (restored, invalid + pending.count)
    }

    /// Exercises the actual copy/restore code on isolated local fixture folders.
    nonisolated static func testFileBackup(at root: URL) throws -> [String] {
        let fm = FileManager.default
        let source = root.appendingPathComponent("source")
        let cloud = root.appendingPathComponent("backup")
        let restored = root.appendingPathComponent("restored")
        for folder in [source, cloud, restored] { try fm.createDirectory(at: folder, withIntermediateDirectories: true) }
        var capsule = Capsule(id: UUID(), title: "Backup fixture", note: "Keep this memory", createdAt: Date(), lock: .date(.distantFuture), openedAt: nil, duration: 0, photoCount: 0)
        capsule.isWritten = true
        let folder = source.appendingPathComponent(capsule.id.uuidString)
        try fm.createDirectory(at: folder, withIntermediateDirectories: true)
        try JSONEncoder.capsule.encode(capsule).write(to: folder.appendingPathComponent("capsule.json"))
        guard copy(folder: folder, into: cloud) else { throw CapsuleFileError.unreadable }
        let result = restore(from: cloud, into: restored, skipping: [])
        let manifest = restored.appendingPathComponent(capsule.id.uuidString).appendingPathComponent("capsule.json")
        guard result.restored == 1, result.incomplete == 0,
              try JSONDecoder.capsule.decode(Capsule.self, from: Data(contentsOf: manifest)).note == capsule.note else { throw CapsuleFileError.unreadable }
        let damaged = cloud.appendingPathComponent(UUID().uuidString)
        try fm.createDirectory(at: damaged, withIntermediateDirectories: true)
        try Data("{}".utf8).write(to: damaged.appendingPathComponent("capsule.json"))
        let damagedResult = restore(from: cloud, into: restored, skipping: [capsule.id.uuidString])
        guard damagedResult.restored == 0, damagedResult.incomplete == 1,
              fm.fileExists(atPath: damaged.path), !fm.fileExists(atPath: restored.appendingPathComponent(damaged.lastPathComponent).path) else { throw CapsuleFileError.unreadable }
        guard coordinatedRemove(cloud.appendingPathComponent(capsule.id.uuidString)), fm.fileExists(atPath: manifest.path) else { throw CapsuleFileError.unreadable }
        return ["Local backup-file copy and staged restore preserve content", "Corrupt backup manifest rejected; original backup preserved", "Backup deletion leaves restored local memory intact"]
    }
}

struct BackupSettings: View {
    @ObservedObject private var backup = CloudBackup.shared
    @AppStorage(CloudBackup.enabledKey) private var enabled = true
    @State private var restoredMessage: String?

    var body: some View {
        Section {
            Toggle("Back up to iCloud", isOn: Binding(get: { enabled }, set: { backup.setEnabled($0) }))
            if enabled {
                LabeledContent("Status", value: statusText)
                Button("Back up now") { Task { await backup.backUpNow() } }
                Button("Restore from iCloud") {
                    Task {
                        let count = await backup.restoreNow()
                        restoredMessage = count == 0
                            ? "No new capsules were restored. Check iCloud status and try again if a memory is missing."
                            : "Brought back \(count) capsule\(count == 1 ? "" : "s")."
                    }
                }
            }
        } header: {
            Text("iCloud backup")
        } footer: {
            Text("Copies sealed memories into your iCloud folder. iOS controls upload and download; keep sufficient iCloud storage and verify a backup before deleting the app. Deletions made while backup is off are applied when you enable it again. Drafts stay on this iPhone.")
        }
        .alert("iCloud", isPresented: Binding(get: { restoredMessage != nil }, set: { if !$0 { restoredMessage = nil } })) {
            Button("OK", role: .cancel) {}
        } message: {
            Text(restoredMessage ?? "")
        }
    }

    private var statusText: String {
        switch backup.status {
        case .failed(let message): return message
        case .off: return "Off"
        case .checking: return "Checking…"
        case .unavailable: return "Sign in to iCloud in Settings"
        case .working(let text): return text
        case .upToDate:
            if let date = backup.lastBackup { return "Copied to iCloud folder \(date.formatted(.relative(presentation: .named)))" }
            return "Local copy ready; iCloud controls upload"
        }
    }
}


/// Serializes file copies and deletions away from the main actor.
private actor BackupFileWork {
    func perform<T: Sendable>(_ work: @Sendable () -> T) -> T { work() }
}
