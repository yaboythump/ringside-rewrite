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
        for (index, delay) in [5.0, 4.0].enumerated() {
            try? await Task.sleep(nanoseconds: UInt64(delay * 1_000_000_000))
            save(name: "snapshot-\(index + 1)")
        }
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
