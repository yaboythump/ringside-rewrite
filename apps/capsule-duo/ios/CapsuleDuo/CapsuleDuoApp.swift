import SwiftUI
import UIKit
import UserNotifications

@main
struct CapsuleDuoApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) private var appDelegate
    @StateObject private var store: CapsuleStore
    @Environment(\.scenePhase) private var scenePhase
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    init() {
        DebugSnapshot.mark("App initialized")
        if ProcessInfo.processInfo.arguments.contains("-CapsuleDemo") {
            // A throwaway store so simulator checks never touch real capsules.
            let demo = FileManager.default.temporaryDirectory.appendingPathComponent("DemoCapsules", isDirectory: true)
            try? FileManager.default.removeItem(at: demo)
            let store = CapsuleStore(root: demo)
            store.seedDemo()
            _store = StateObject(wrappedValue: store)
        } else {
            _store = StateObject(wrappedValue: CapsuleStore())
        }
    }

    var body: some Scene {
        WindowGroup {
            ShelfView()
                .environmentObject(store)
                .preferredColorScheme(.dark)
                .modifier(AppLockGate())
                .transaction { if reduceMotion { $0.animation = nil; $0.disablesAnimations = true } }
                .task { await DebugSnapshot.runIfAsked() }
                .task { await CapsuleSelfTest.runIfAsked() }
                .task { CloudBackup.shared.start(with: store) }
                .onChange(of: scenePhase) { _, phase in
                    // Capsules become ready while the app is closed, so refresh the widgets.
                    if phase == .active || phase == .background { CloudBackup.shared.refreshWidgets() }
                    if phase == .active { store.refreshReminders() }
                }
        }
    }
}

/// Shows the "capsule unsealed" notification even while the app is open.
final class AppDelegate: NSObject, UIApplicationDelegate, UNUserNotificationCenterDelegate {
    func application(_ application: UIApplication,
                     didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil) -> Bool {
        UNUserNotificationCenter.current().delegate = self
        return true
    }

    func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification,
                                withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([.banner, .sound])
    }

    /// Tapping the yearly ritual reminder opens a new capsule.
    func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse,
                                withCompletionHandler completionHandler: @escaping () -> Void) {
        if response.notification.request.content.userInfo["ritual"] as? Bool == true {
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) {
                NotificationCenter.default.post(name: .dearTomorrowRitual, object: nil)
            }
        }
        completionHandler()
    }
}

/// `-CapsuleSnapshot` saves pictures of the app into its tmp folder, for checking
/// builds on simulators that can't take screenshots themselves.
enum DebugSnapshot {
    @MainActor
    static func runIfAsked() async {
        guard ProcessInfo.processInfo.arguments.contains("-CapsuleSnapshot") else { return }
        mark("Screenshot task started")
        for (index, delay) in [5.0, 4.0].enumerated() {
            try? await Task.sleep(nanoseconds: UInt64(delay * 1_000_000_000))
            mark("Saving snapshot \(index + 1)")
            save(name: "snapshot-\(index + 1)")
        }
    }

    static func mark(_ message: String) {
        guard ProcessInfo.processInfo.arguments.contains("-CapsuleSnapshot") else { return }
        let url = FileManager.default.temporaryDirectory.appendingPathComponent("debug-progress.txt")
        let line = "\(Date()) \(message)\n"
        if let handle = try? FileHandle(forWritingTo: url) {
            try? handle.seekToEnd(); try? handle.write(contentsOf: Data(line.utf8)); try? handle.close()
        } else { try? Data(line.utf8).write(to: url) }
    }

    @MainActor
    static func save(name: String) {
        let windows = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.flatMap(\.windows)
        guard let window = windows.first(where: \.isKeyWindow) ?? windows.first else { return }
        let renderer = UIGraphicsImageRenderer(bounds: window.bounds)
        let image = renderer.image { _ in
            for window in windows.sorted(by: { $0.windowLevel < $1.windowLevel }) where !window.isHidden {
                window.drawHierarchy(in: window.bounds, afterScreenUpdates: true)
            }
        }
        let url = FileManager.default.temporaryDirectory.appendingPathComponent("\(name).png")
        try? image.pngData()?.write(to: url)
        print("CapsuleDuo snapshot \(name) \(window.bounds.size)")
    }
}

/// Runs only when explicitly launched in a throwaway simulator test session.
enum CapsuleSelfTest {
    @MainActor
    static func runIfAsked() async {
        guard ProcessInfo.processInfo.arguments.contains("-CapsuleSelfTest"),
              ProcessInfo.processInfo.arguments.contains("-CapsuleDemo") else { return }
        DebugSnapshot.mark("Self-test started")
        let root = FileManager.default.temporaryDirectory.appendingPathComponent("SelfTest-\(UUID().uuidString)")
        let fm = FileManager.default
        var passed: [String] = []
        func pass(_ name: String) { passed.append(name); DebugSnapshot.mark(name) }
        var failure: String?
        defer { try? fm.removeItem(at: root) }
        do {
            let store = CapsuleStore(root: root.appendingPathComponent("source"))
            let letter = try store.seal(title: "A real letter", note: "Keep this memory", lock: .openWhen("I need encouragement"), recording: nil, duration: 0, photos: [])
            guard letter.isWritten == true, store.capsules.count == 1 else { throw CapsuleFileError.unreadable }
            pass("Written capsule seals without recording")
            store.open(letter)
            guard store.capsule(id: letter.id)?.isOpened == true else { throw CapsuleFileError.unreadable }
            pass("Open When capsule opens and saves")
            let exported = try store.exportFile(for: letter, from: "Test sender")
            defer { try? fm.removeItem(at: exported.deletingLastPathComponent()) }
            let receiver = CapsuleStore(root: root.appendingPathComponent("receiver"))
            let imported = try await receiver.importCapsule(from: exported)
            guard imported.id != letter.id, imported.originID == letter.id, imported.openedAt == nil,
                  imported.note == letter.note, imported.isWritten == true else { throw CapsuleFileError.unreadable }
            pass("Shared letter imports sealed with preserved content")
            let duplicate = try await receiver.importCapsule(from: exported)
            guard duplicate.id == imported.id, receiver.capsules.count == 1 else { throw CapsuleFileError.unreadable }
            pass("Duplicate import does not create a second memory")
            DebugSnapshot.mark("Preparing trailing-data fixture")
            let damaged = root.appendingPathComponent("damaged.dtcapsule")
            try (Data(contentsOf: exported) + Data([0])).write(to: damaged)
            DebugSnapshot.mark("Importing trailing-data fixture")
            do { _ = try await receiver.importCapsule(from: damaged); throw TestFailure.acceptedDamagedFile }
            catch TestFailure.acceptedDamagedFile { throw TestFailure.acceptedDamagedFile }
            catch { pass("Trailing-data package rejected without modifying Vault") }
            var missingMedia = letter
            missingMedia.id = UUID()
            missingMedia.isWritten = nil
            let incomplete = root.appendingPathComponent("missing-media.dtcapsule")
            try CapsulePackage.pack(manifest: JSONEncoder.capsule.encode(missingMedia), files: []).write(to: incomplete)
            do { _ = try await receiver.importCapsule(from: incomplete); throw TestFailure.acceptedDamagedFile }
            catch TestFailure.acceptedDamagedFile { throw TestFailure.acceptedDamagedFile }
            catch {
                guard receiver.capsules.count == 1 else { throw CapsuleFileError.unreadable }
                pass("Package missing declared recording rejected without modifying Vault")
            }
            let reopened = CapsuleStore(root: store.root)
            guard reopened.capsules.first?.note == letter.note, reopened.capsules.first?.isOpened == true else { throw CapsuleFileError.unreadable }
            pass("Store reload preserves written content and opened state")
            do {
                _ = try store.seal(title: "Too large", note: String(repeating: "x", count: 1_048_577), lock: .date(.distantFuture), recording: nil, duration: 0, photos: [])
                throw TestFailure.failedSaveSucceeded
            } catch CapsuleError.messageTooLarge {
                guard store.capsules.count == 1 else { throw CapsuleFileError.unreadable }
                pass("Oversized text is rejected before a saved memory can become unreadable")
            }
            let record = root.appendingPathComponent("recording.m4a")
            try Data([1,2,3]).write(to: record)
            let blockedRoot = root.appendingPathComponent("not-a-directory")
            try Data([0]).write(to: blockedRoot)
            let blockedStore = CapsuleStore(root: blockedRoot)
            do {
                _ = try blockedStore.seal(title: "Failure", note: "", lock: .date(.distantFuture), recording: record, duration: 1, photos: [])
                throw TestFailure.failedSaveSucceeded
            } catch TestFailure.failedSaveSucceeded { throw TestFailure.failedSaveSucceeded }
            catch {
                guard fm.fileExists(atPath: record.path) else { throw CapsuleFileError.unreadable }
                pass("Failed seal preserves original recording")
            }
            let fileChecks = try await Task.detached(priority: .utility) {
                try CloudBackup.testFileBackup(at: root.appendingPathComponent("backup-fixtures"))
            }.value
            for check in fileChecks { pass(check) }
            let now = Date()
            let nextDate = now.addingTimeInterval(60)
            let laterDate = now.addingTimeInterval(120)
            let widget = WidgetSummary(nextTitle: "Your next memory", nextDate: nextDate, nextFrom: nil, readyCount: 1, sealedCount: 2, upcomingDates: [nextDate, laterDate])
            guard widget.readyCount(at: now) == 1,
                  widget.readyCount(at: nextDate) == 2,
                  widget.readyCount(at: laterDate) == 3,
                  widget.nextDate(at: nextDate) == laterDate else { throw CapsuleFileError.unreadable }
            pass("Widget counts multiple arrivals and advances the next countdown")
            let oldWidget = Data("{\"readyCount\":1,\"sealedCount\":0}".utf8)
            guard try JSONDecoder().decode(WidgetSummary.self, from: oldWidget).readyCount(at: now) == 1 else { throw CapsuleFileError.unreadable }
            pass("Legacy widget summary remains readable")
            receiver.delete(imported)
            guard receiver.capsules.isEmpty, !fm.fileExists(atPath: receiver.folder(for: imported.id).path) else { throw CapsuleFileError.unreadable }
            pass("Deletion removes local manifest and files")
        } catch { failure = String(describing: error) }
        DebugSnapshot.mark("Self-test finished: \(failure ?? "success")")
        let result: [String: Any] = ["passed": passed, "failure": failure as Any? ?? NSNull(), "success": failure == nil]
        let output = fm.temporaryDirectory.appendingPathComponent("selftest.json")
        if let data = try? JSONSerialization.data(withJSONObject: result, options: [.prettyPrinted, .sortedKeys]) { try? data.write(to: output) }
    }
    private enum TestFailure: Error { case acceptedDamagedFile, failedSaveSucceeded }
}
