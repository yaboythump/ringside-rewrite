import Foundation
import UIKit
import UserNotifications

/// One sealed voice message to your future self.
struct Capsule: Codable, Identifiable, Hashable {
    enum Lock: Codable, Hashable {
        /// Stays sealed until this moment.
        case date(Date)
        /// "Open when…": you decide when the moment has come.
        case openWhen(String)
    }

    var id: UUID
    var title: String
    var note: String
    var createdAt: Date
    var lock: Lock
    var openedAt: Date?
    var duration: TimeInterval
    var photoCount: Int
    /// The question you were answering, if you used a prompt.
    var prompt: String? = nil
    /// What you said, written out on this iPhone. Only shown once the capsule is open.
    var transcript: String? = nil
    /// The earlier capsule this one answers ("reply to your past self").
    var replyToID: UUID? = nil
    /// A video message instead of a voice one.
    var isVideo: Bool? = nil
    /// Who you sent it to, if it's for someone else.
    var recipient: String? = nil
    /// Who sent it to you, if someone else recorded it.
    var sender: String? = nil
    /// The id of the original capsule, so the same file isn't added twice.
    var originID: UUID? = nil

    var isWritten: Bool? = nil

    var hasVideo: Bool { isVideo == true }

    var isOpened: Bool { openedAt != nil }

    var unlockDate: Date? {
        if case .date(let date) = lock { return date }
        return nil
    }

    var openWhenText: String? {
        if case .openWhen(let text) = lock { return text }
        return nil
    }

    /// Whether the seal may be broken right now.
    func canOpen(at now: Date) -> Bool {
        if isOpened { return true }
        switch lock {
        case .date(let date): return date <= now
        case .openWhen: return true
        }
    }
}

enum CapsuleError: LocalizedError {
    case noRecording, messageTooLarge
    var errorDescription: String? {
        switch self {
        case .noRecording: return "The recording could not be found. Record it again before sealing."
        case .messageTooLarge: return "This message has too much text to save safely. Shorten the letter or title and try again."
        }
    }
}

/// Keeps every capsule on this iPhone, in Application Support. Nothing is uploaded.
@MainActor
final class CapsuleStore: ObservableObject {
    @Published private(set) var capsules: [Capsule] = []
    /// Told about every saved or deleted capsule (id, deleted), for iCloud backup and widgets.
    var onChange: ((UUID, Bool) -> Void)?

    @Published var storageError: String?

    let root: URL
    private let encoder: JSONEncoder = {
        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .iso8601
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        return encoder
    }()
    private let decoder: JSONDecoder = {
        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        return decoder
    }()

    init(root: URL? = nil) {
        let fm = FileManager.default
        if let root {
            self.root = root
        } else {
            let support = fm.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            self.root = support.appendingPathComponent("Capsules", isDirectory: true)
        }
        try? fm.createDirectory(at: self.root, withIntermediateDirectories: true, attributes: [.protectionKey: FileProtectionType.complete])
        load()
    }

    // MARK: Files

    func folder(for id: UUID) -> URL {
        root.appendingPathComponent(id.uuidString, isDirectory: true)
    }

    func audioURL(for capsule: Capsule) -> URL {
        folder(for: capsule.id).appendingPathComponent("voice.m4a")
    }

    /// The voice or video file.
    func mediaURL(for capsule: Capsule) -> URL {
        folder(for: capsule.id).appendingPathComponent(capsule.hasVideo ? "video.mov" : "voice.m4a")
    }

    func photoURLs(for capsule: Capsule) -> [URL] {
        (0..<capsule.photoCount).map { folder(for: capsule.id).appendingPathComponent("photo-\($0).jpg") }
    }

    private func manifestURL(for id: UUID) -> URL {
        folder(for: id).appendingPathComponent("capsule.json")
    }

    func load() {
        let fm = FileManager.default
        let folders = (try? fm.contentsOfDirectory(at: root, includingPropertiesForKeys: nil)) ?? []
        capsules = folders.compactMap { folder in
            guard let data = try? Data(contentsOf: folder.appendingPathComponent("capsule.json")) else { return nil }
            guard data.count <= 1_048_576,
                  let capsule = try? decoder.decode(Capsule.self, from: data),
                  capsule.id.uuidString == folder.lastPathComponent,
                  (0...8).contains(capsule.photoCount), capsule.duration.isFinite, capsule.duration >= 0 else { return nil }
            return capsule
        }
        .sorted { $0.createdAt > $1.createdAt }
    }

    private func write(_ capsule: Capsule) throws {
        try FileManager.default.createDirectory(at: folder(for: capsule.id), withIntermediateDirectories: true)
        let data = try encoder.encode(capsule)
        guard data.count <= 1_048_576 else { throw CapsuleError.messageTooLarge }
        try data.write(to: manifestURL(for: capsule.id), options: [.atomic, .completeFileProtection])
        if let index = capsules.firstIndex(where: { $0.id == capsule.id }) {
            capsules[index] = capsule
        } else {
            capsules.insert(capsule, at: 0)
        }
        onChange?(capsule.id, false)
    }

    // MARK: Actions

    /// Moves the draft recording and photos into a new capsule folder and seals it.
    @discardableResult
    func seal(title: String, note: String, lock: Capsule.Lock,
              recording: URL?, duration: TimeInterval, photos: [Data],
              prompt: String? = nil, replyTo: UUID? = nil,
              isVideo: Bool = false, recipient: String? = nil) throws -> Capsule {
        let fm = FileManager.default
        var capsule = Capsule(id: UUID(), title: title, note: note, createdAt: Date(), lock: lock,
                              openedAt: nil, duration: duration, photoCount: photos.count,
                              prompt: prompt, replyToID: replyTo,
                              isVideo: isVideo ? true : nil, recipient: recipient)
        capsule.isWritten = recording == nil ? true : nil
        let destination = folder(for: capsule.id)
        try fm.createDirectory(at: destination, withIntermediateDirectories: true, attributes: [.protectionKey: FileProtectionType.complete])
        var committed = false
        defer { if !committed { try? fm.removeItem(at: destination) } }
        if let recording {
            guard fm.fileExists(atPath: recording.path) else { throw CapsuleError.noRecording }
            try fm.copyItem(at: recording, to: mediaURL(for: capsule))
            try fm.setAttributes([.protectionKey: FileProtectionType.complete], ofItemAtPath: mediaURL(for: capsule).path)
        }
        for (index, data) in photos.enumerated() {
            try data.write(to: folder(for: capsule.id).appendingPathComponent("photo-\(index).jpg"),
                           options: [.atomic, .completeFileProtection])
        }
        capsule.photoCount = photos.count
        try write(capsule)
        committed = true
        scheduleReminder(for: capsule)
        let sealed = capsule
        // Write it out now if speech recognition is already allowed; otherwise it can be made after opening.
        Task { await self.transcribe(sealed, askPermission: false) }
        return capsule
    }

    /// Writes out the voice message on this iPhone and saves it with the capsule.
    @discardableResult
    func transcribe(_ capsule: Capsule, askPermission: Bool) async -> Bool {
        let url = mediaURL(for: capsule)
        guard FileManager.default.fileExists(atPath: url.path),
              let text = await Transcriber.transcribe(url, askPermission: askPermission),
              var current = capsules.first(where: { $0.id == capsule.id }) else { return false }
        current.transcript = text
        try? write(current)
        return true
    }

    /// Every capsule in the same conversation (the original and all replies), oldest first.
    func thread(for capsule: Capsule) -> [Capsule] {
        var root = capsule
        var seen: Set<UUID> = [root.id]
        while let parentID = root.replyToID, let parent = self.capsule(id: parentID), !seen.contains(parent.id) {
            seen.insert(parent.id)
            root = parent
        }
        var result: [Capsule] = []
        var queue = [root]
        var visited: Set<UUID> = []
        while !queue.isEmpty {
            let next = queue.removeFirst()
            guard visited.insert(next.id).inserted else { continue }
            result.append(next)
            queue += capsules.filter { $0.replyToID == next.id }
        }
        return result.sorted { $0.createdAt < $1.createdAt }
    }

    /// Saves a capsule that was made elsewhere (one someone sent you) and sets its reminder.
    func add(_ capsule: Capsule) throws {
        try write(capsule)
        capsules.sort { $0.createdAt > $1.createdAt }
        scheduleReminder(for: capsule)
    }

    func open(_ capsule: Capsule) {
        guard var current = capsules.first(where: { $0.id == capsule.id }),
              !current.isOpened, current.canOpen(at: Date()) else { return }
        current.openedAt = Date()
        do { try write(current) }
        catch { storageError = "Couldn’t save the opened capsule. Please try again." }
    }

    func delete(_ capsule: Capsule) {
        do { try FileManager.default.removeItem(at: folder(for: capsule.id)) }
        catch { storageError = "Couldn’t delete this capsule. Please try again."; return }
        CapsuleNotifications.update(removing: [capsule.id.uuidString])
        capsules.removeAll { $0.id == capsule.id }
        onChange?(capsule.id, true)
    }

    func capsule(id: UUID) -> Capsule? {
        capsules.first { $0.id == id }
    }

    // MARK: Reminders

    func requestNotificationPermission() async {
        _ = await CapsuleNotifications.requestPermission()
        refreshReminders()
    }

    func refreshReminders() {
        let upcoming = capsules.filter { !$0.isOpened && ($0.unlockDate ?? .distantPast) > Date() }
            .sorted { ($0.unlockDate ?? .distantFuture) < ($1.unlockDate ?? .distantFuture) }
        CapsuleNotifications.update(removing: capsules.map { $0.id.uuidString }, adding: upcoming.prefix(60).compactMap(reminderRequest))
    }

    private func scheduleReminder(for capsule: Capsule) {
        if let request = reminderRequest(for: capsule) { CapsuleNotifications.update(adding: [request]) }
    }

    private func reminderRequest(for capsule: Capsule) -> UNNotificationRequest? {
        guard let date = capsule.unlockDate, date > Date() else { return nil }
        let content = UNMutableNotificationContent()
        content.title = "A memory is ready"
        content.body = "Open Dear Tomorrow to revisit your capsule."
        content.sound = .default
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(secondsFromGMT: 0)!
        var parts = calendar.dateComponents([.year, .month, .day, .hour, .minute, .second], from: date)
        parts.calendar = Calendar(identifier: .gregorian)
        parts.timeZone = TimeZone(secondsFromGMT: 0)
        let trigger = UNCalendarNotificationTrigger(dateMatching: parts, repeats: false)
        return UNNotificationRequest(identifier: capsule.id.uuidString, content: content, trigger: trigger)
    }

    // MARK: Demo data for simulator checks

    /// `-CapsuleDemo` fills a throwaway store with example capsules.
    func seedDemo() {
        guard capsules.isEmpty else { return }
        let day: TimeInterval = 86_400
        let now = Date()
        let launch = Capsule(id: UUID(), title: "Before the channel launch", note: "Whatever the numbers say, you shipped it. That was the hard part.\n\nGo get a good dinner.",
                             createdAt: now.addingTimeInterval(-200 * day), lock: .date(now.addingTimeInterval(-20 * day)),
                             openedAt: now.addingTimeInterval(-19 * day), duration: 48, photoCount: 0,
                             prompt: "What are you nervous about right now?",
                             transcript: "Hey. It's the night before the first video goes up. I keep refreshing the upload page like that'll help. I'm nervous nobody watches it. But I made the thing. If you're hearing this, I hope you kept going.")
        let examples: [Capsule] = [
            Capsule(id: UUID(), title: "First week at the new place", note: "The boxes are still everywhere. Remember how scared you were? Look how far you've come.",
                    createdAt: now.addingTimeInterval(-380 * day), lock: .date(now.addingTimeInterval(-2 * day)),
                    openedAt: nil, duration: 94, photoCount: 0),
            Capsule(id: UUID(), title: "For your 30th", note: "",
                    createdAt: now.addingTimeInterval(-60 * day), lock: .date(now.addingTimeInterval(95 * day)),
                    openedAt: nil, duration: 0, photoCount: 0, isVideo: true, sender: "Mom"),
            Capsule(id: UUID(), title: "Read this on a hard day", note: "",
                    createdAt: now.addingTimeInterval(-40 * day), lock: .openWhen("I'm stressed about money"),
                    openedAt: nil, duration: 61, photoCount: 0),
            Capsule(id: UUID(), title: "Birthday, one year out", note: "",
                    createdAt: now.addingTimeInterval(-5 * day), lock: .date(now.addingTimeInterval(212 * day)),
                    openedAt: nil, duration: 133, photoCount: 0),
            launch,
            Capsule(id: UUID(), title: "Reply: Before the channel launch", note: "",
                    createdAt: now.addingTimeInterval(-18 * day), lock: .date(now.addingTimeInterval(347 * day)),
                    openedAt: nil, duration: 75, photoCount: 0, prompt: "What would you tell the person who recorded this?",
                    replyToID: launch.id),
        ]
        for var capsule in examples {
            capsule.isWritten = true
            capsule.isVideo = nil
            capsule.duration = 0
            capsule.transcript = nil
            if capsule.note.isEmpty { capsule.note = "A little piece of today, waiting for tomorrow. Remember what mattered, and how far you have come." }
            try? write(capsule)
        }
        capsules.sort { $0.createdAt > $1.createdAt }
    }
}

/// Notification-service IPC can wait synchronously even for APIs that return no value.
/// Keep those calls off the UI thread and serialize remove/add ordering.
enum CapsuleNotifications {
    private static let queue = DispatchQueue(label: "com.ctnetworkstudios.capsuleduo.reminders", qos: .utility)
    private static var isDemo: Bool { ProcessInfo.processInfo.arguments.contains("-CapsuleDemo") }

    static func update(removing identifiers: [String] = [], adding requests: [UNNotificationRequest] = []) {
        guard !isDemo else { return }
        queue.async {
            let center = UNUserNotificationCenter.current()
            if !identifiers.isEmpty { center.removePendingNotificationRequests(withIdentifiers: identifiers) }
            for request in requests { center.add(request) }
        }
    }

    static func requestPermission() async -> Bool {
        guard !isDemo else { return false }
        return await withCheckedContinuation { continuation in
            queue.async {
                UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound, .badge]) { granted, _ in
                    continuation.resume(returning: granted)
                }
            }
        }
    }

    static func authorizationStatus() async -> UNAuthorizationStatus {
        guard !isDemo else { return .notDetermined }
        return await withCheckedContinuation { continuation in
            queue.async {
                UNUserNotificationCenter.current().getNotificationSettings { settings in
                    continuation.resume(returning: settings.authorizationStatus)
                }
            }
        }
    }
}

enum CapsuleFormat {
    /// "Opens in 212 days", "Opens in 5 hours", "Ready to open".
    static func countdown(to date: Date, from now: Date) -> String {
        let seconds = date.timeIntervalSince(now)
        if seconds <= 0 { return "Ready to open" }
        let days = Int(seconds / 86_400)
        if days >= 365 {
            let years = Double(days) / 365
            return years >= 2 ? "Opens in \(Int(years)) years" : "Opens in over a year"
        }
        if days >= 2 { return "Opens in \(days) days" }
        if days == 1 { return "Opens in 1 day" }
        let hours = Int(seconds / 3600)
        if hours >= 1 { return "Opens in \(hours) hour\(hours == 1 ? "" : "s")" }
        let minutes = max(1, Int(seconds / 60))
        return "Opens in \(minutes) minute\(minutes == 1 ? "" : "s")"
    }

    static func duration(_ seconds: TimeInterval) -> String {
        let total = max(0, Int(seconds.rounded()))
        return String(format: "%d:%02d", total / 60, total % 60)
    }

    /// "2 years ago", "40 days ago".
    static func ago(_ date: Date, from now: Date) -> String {
        let days = Int(now.timeIntervalSince(date) / 86_400)
        if days >= 730 { return "\(days / 365) years ago" }
        if days >= 365 { return "a year ago" }
        if days >= 2 { return "\(days) days ago" }
        if days == 1 { return "yesterday" }
        return "today"
    }
}

enum PhotoPrep {
    /// Shrinks a picked photo to at most 2048 points on its long side and stores it as JPEG.
    static func jpeg(from data: Data) -> Data? {
        guard let image = UIImage(data: data) else { return nil }
        let longest = max(image.size.width, image.size.height)
        let scale = min(1, 2048 / max(longest, 1))
        let size = CGSize(width: image.size.width * scale, height: image.size.height * scale)
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let resized = UIGraphicsImageRenderer(size: size, format: format).image { _ in
            image.draw(in: CGRect(origin: .zero, size: size))
        }
        return resized.jpegData(compressionQuality: 0.82)
    }
}
