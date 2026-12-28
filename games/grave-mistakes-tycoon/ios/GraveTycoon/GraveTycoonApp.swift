import AVFoundation
import SwiftUI
import UIKit
import WebKit

@main
struct GraveTycoonApp: App {
    init() {
        // Ambient: respects the silent switch and leaves the player's own music running.
        do {
            try AVAudioSession.sharedInstance().setCategory(.ambient, options: [.mixWithOthers])
        } catch {
            NSLog("Grave Tycoon audio session could not be configured: %@", error.localizedDescription)
        }
    }

    var body: some Scene {
        WindowGroup {
            GameView()
                .ignoresSafeArea()
                .background(Color(red: 0.173, green: 0.102, blue: 0.18).ignoresSafeArea())
                .preferredColorScheme(.dark)
        }
    }
}

struct GameView: UIViewRepresentable {
    func makeCoordinator() -> GameController { GameController() }

    func makeUIView(context: Context) -> WKWebView {
        let controller = context.coordinator
        let configuration = WKWebViewConfiguration()
        // Saves are owned by the app (see GameController), so WebKit storage can stay ephemeral.
        configuration.websiteDataStore = .nonPersistent()
        configuration.allowsInlineMediaPlayback = true
        configuration.userContentController.add(controller, name: GameController.bridgeName)
        configuration.userContentController.addUserScript(controller.bootstrap())

        let webView = WKWebView(frame: .zero, configuration: configuration)
        let background = UIColor(red: 0.173, green: 0.102, blue: 0.18, alpha: 1)
        webView.navigationDelegate = controller
        webView.isOpaque = false
        webView.backgroundColor = background
        webView.scrollView.backgroundColor = background
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.scrollView.isScrollEnabled = false // The game scrolls its own building.
        webView.allowsLinkPreview = false

        if let gameURL = controller.gameURL {
            webView.loadFileURL(gameURL, allowingReadAccessTo: gameURL)
        } else {
            webView.loadHTMLString("<body style='background:#000;color:#fff'><h1>Game files could not load.</h1></body>", baseURL: nil)
        }
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    static func dismantleUIView(_ uiView: WKWebView, coordinator: GameController) {
        uiView.configuration.userContentController.removeScriptMessageHandler(forName: GameController.bridgeName)
        uiView.navigationDelegate = nil
        uiView.stopLoading()
    }
}

// MARK: - Bridge between the game page and the app

@MainActor
final class GameController: NSObject, WKScriptMessageHandler, WKNavigationDelegate {
    static let bridgeName = "graveTycoon"
    private static let keys: Set<String> = ["gmt_save", "gmt_sound"]
    private static let maximumSaveBytes = 256 * 1024
    let gameURL = Bundle.main.url(forResource: "index", withExtension: "html")

    private var saveURL: URL {
        URL.applicationSupportDirectory.appending(path: "GraveTycoon/game-saves.json")
    }

    private lazy var saves: [String: String] = {
        guard let contents = try? Data(contentsOf: saveURL),
              let decoded = try? JSONDecoder().decode([String: String].self, from: contents) else { return [:] }
        return decoded.filter { Self.keys.contains($0.key) }
    }()

    func bootstrap() -> WKUserScript {
        // The base64 string cannot terminate the injected JavaScript literal.
        let encoded = ((try? JSONEncoder().encode(saves)) ?? Data("{}".utf8)).base64EncodedString()
        let source = """
        (() => {
            const seed = Uint8Array.from(atob("\(encoded)"), letter => letter.charCodeAt(0));
            const saves = JSON.parse(new TextDecoder().decode(seed));
            const send = message => window.webkit.messageHandlers["\(Self.bridgeName)"].postMessage(message);
            Object.defineProperty(window, "GraveNative", {value: Object.freeze({
                getItem(key) { return Object.hasOwn(saves, key) ? saves[key] : null; },
                setItem(key, value) {
                    saves[key] = String(value);
                    send({action: "save", key: key, value: saves[key]});
                },
                post(message) { send(message); },
            })});
        })();
        """
        return WKUserScript(source: source, injectionTime: .atDocumentStart, forMainFrameOnly: true)
    }

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == Self.bridgeName,
              message.frameInfo.isMainFrame,
              let origin = message.frameInfo.request.url?.standardizedFileURL,
              origin == gameURL?.standardizedFileURL,
              let body = message.body as? [String: Any],
              let action = body["action"] as? String else { return }

        switch action {
        case "save":
            guard let key = body["key"] as? String, Self.keys.contains(key),
                  let value = body["value"] as? String, value.utf8.count <= Self.maximumSaveBytes else { return }
            store(key: key, value: value)
        case "haptic":
            haptic(body["style"] as? String ?? "light")
        default:
            return
        }
    }

    private func store(key: String, value: String) {
        saves[key] = value
        do {
            try FileManager.default.createDirectory(at: saveURL.deletingLastPathComponent(), withIntermediateDirectories: true)
            try JSONEncoder().encode(saves).write(to: saveURL, options: .atomic)
        } catch {
            NSLog("Grave Tycoon could not save: %@", error.localizedDescription)
        }
    }

    private func haptic(_ style: String) {
        switch style {
        case "success": UINotificationFeedbackGenerator().notificationOccurred(.success)
        case "warning": UINotificationFeedbackGenerator().notificationOccurred(.warning)
        case "error": UINotificationFeedbackGenerator().notificationOccurred(.error)
        default: UIImpactFeedbackGenerator(style: .light).impactOccurred()
        }
    }

    func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                 decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        guard navigationAction.targetFrame?.isMainFrame == true,
              let destination = navigationAction.request.url?.standardizedFileURL,
              destination == gameURL?.standardizedFileURL else {
            decisionHandler(.cancel)
            return
        }
        decisionHandler(.allow)
    }

    func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
        // Reload with the latest save after iOS reclaims WebKit in the background.
        let controller = webView.configuration.userContentController
        controller.removeAllUserScripts()
        controller.addUserScript(bootstrap())
        if let gameURL { webView.loadFileURL(gameURL, allowingReadAccessTo: gameURL) }
    }
}
