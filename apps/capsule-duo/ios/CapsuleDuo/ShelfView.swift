import SwiftUI
import UIKit

extension Capsule {
    var displayTitle: String {
        let trimmed = title.trimmingCharacters(in: .whitespacesAndNewlines)
        return trimmed.isEmpty ? "Message from \(createdAt.formatted(date: .abbreviated, time: .omitted))" : trimmed
    }

    /// How far along the wait is, for the orbit ring. Nil for "Open when…" and opened capsules.
    func progress(at now: Date) -> Double? {
        guard !isOpened, let date = unlockDate else { return nil }
        let total = date.timeIntervalSince(createdAt)
        guard total > 0 else { return 1 }
        return min(1, max(0, now.timeIntervalSince(createdAt) / total))
    }

    func statusLine(at now: Date) -> String {
        let who = sender.map { "From \($0) · " } ?? recipient.map { "To \($0) · " } ?? ""
        return who + baseStatus(at: now)
    }

    private func baseStatus(at now: Date) -> String {
        if let openedAt {
            return "Opened \(openedAt.formatted(date: .abbreviated, time: .omitted))"
        }
        switch lock {
        case .openWhen(let text):
            return "Open when \(text)"
        case .date(let date):
            if date <= now { return "Ready to open · sealed \(CapsuleFormat.ago(createdAt, from: now))" }
            return "\(CapsuleFormat.countdown(to: date, from: now)) · \(date.formatted(date: .abbreviated, time: .omitted))"
        }
    }
}

/// Home screen: record on one side of the fold, your sealed capsules on the other.
struct ShelfView: View {
    @EnvironmentObject private var store: CapsuleStore
    @Environment(\.dynamicTypeSize) private var typeSize
    private struct ComposerRequest: Identifiable {
        let id = UUID()
        let focus: String
        var prompt: String? = nil
    }
    @State private var composer: ComposerRequest?
    @State private var importError: String?
    @State private var destination = "Home"
    @State private var vaultFilter = "All"
    @State private var searchText = ""
    @AppStorage("dearTomorrowName") private var displayName = ""
    @State private var profile = false
    @State private var selected: UUID?
    @State private var showingAbout = false
    @State private var startedDemo = false
    @AppStorage("dearTomorrowWelcomed") private var welcomed = false
    @State private var showingWelcome = false

    var body: some View {
        NavigationStack {
            TimelineView(.periodic(from: .now, by: 1)) { context in
                DuoSplit {
                    if destination == "Home" { primary(now: context.date) }
                    else { collection(now: context.date) }
                } secondary: {
                    if destination == "Home" { secondary(now: context.date) }
                }
            }
            .background(CosmicBackground())
            .toolbar(.hidden, for: .navigationBar)
            .safeAreaInset(edge: .bottom, spacing: 0) { navigationBar.background(Palette.paper) }
            .sheet(isPresented: $profile) {
                NavigationStack {
                    Form {
                        TextField("Your first name", text: $displayName, prompt: Text("Your first name").foregroundStyle(Palette.muted))
                            .listRowBackground(Palette.card)
                    }
                        .scrollContentBackground(.hidden).background(CosmicBackground())
                        .foregroundStyle(Palette.ink).tint(Palette.gold)
                        .navigationTitle("Your profile")
                        .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { profile = false } } }
                }
            }
            .navigationDestination(item: $selected) { id in
                CapsuleView(capsuleID: id)
            }
            .navigationDestination(for: UUID.self) { id in
                CapsuleView(capsuleID: id)
            }
        }
        .alert("Storage", isPresented: Binding(get: { store.storageError != nil }, set: { if !$0 { store.storageError = nil } })) {
            Button("OK", role: .cancel) { store.storageError = nil }
        } message: { Text(store.storageError ?? "") }
        .tint(Palette.wax)
        .fullScreenCover(item: $composer) { request in
            ComposeView(initialFocus: request.focus, initialPrompt: request.prompt)
        }
        .onOpenURL { url in
            Task {
            do {
                let capsule = try await store.importCapsule(from: url)
                destination = "Home"
                selected = capsule.id
            } catch {
                importError = error.localizedDescription
            }
            }
        }
        .alert("Couldn't add this capsule", isPresented: Binding(get: { importError != nil }, set: { if !$0 { importError = nil } })) {
            Button("OK", role: .cancel) {}
        } message: {
            Text(importError ?? "")
        }
        .onReceive(NotificationCenter.default.publisher(for: .dearTomorrowRitual)) { _ in
            composer = ComposerRequest(focus: "Record", prompt: Prompts.ritual)
        }
        .sheet(isPresented: $showingAbout) { AboutView() }
        .fullScreenCover(isPresented: $showingWelcome) {
            WelcomeView { welcomed = true; showingWelcome = false }
        }
        .task {
            startDemoIfAsked()
            if !welcomed && !ProcessInfo.processInfo.arguments.contains("-CapsuleDemo") { showingWelcome = true }
        }
    }

    // MARK: Panes

    @ViewBuilder
    private func primary(now: Date) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            VStack(spacing: 12) {
                ZStack(alignment: .top) {
                    Image("EnvelopeBrand").resizable().scaledToFit()
                        .frame(width: 68, height: 68).clipShape(RoundedRectangle(cornerRadius: 24)).accessibilityHidden(true)
                    HStack {
                        Button { profile = true } label: { Image(systemName: "person.crop.circle").font(.title).frame(minWidth: 44, minHeight: 44) }.accessibilityLabel("Your profile")
                        Spacer()
                        Button { destination = "Scheduled" } label: { Image(systemName: "bell").font(.title2).frame(minWidth: 44, minHeight: 44) }.accessibilityLabel("Upcoming memories")
                        Button { showingAbout = true } label: { Image(systemName: "gearshape").font(.title2).frame(minWidth: 44, minHeight: 44) }.accessibilityLabel("Settings")
                    }.foregroundStyle(Palette.gold).padding(.top, 12)
                }.frame(maxWidth: .infinity)
                Text("Dear Tomorrow")
                    .font(.system(size: 34, weight: .medium, design: .serif).italic())
                    .foregroundStyle(Palette.gold)
                    .lineLimit(1).minimumScaleFactor(0.5)
                Text("YOUR MEMORIES. YOURS FOREVER.")
                    .font(.caption2.weight(.medium)).tracking(2)
                    .foregroundStyle(Palette.ink)
            }
            .frame(maxWidth: .infinity)
            .padding(.vertical, 4)
            VStack(alignment: .leading, spacing: 8) {
                Text(greeting(now))
                    .font(.system(.title2, design: .serif).weight(.semibold))
                    .foregroundStyle(Palette.ink)
                Text("Leave a thought, a plan, a promise or a reminder for the person you’ll become.")
                    .foregroundStyle(Palette.muted)
            }

            LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 8), count: typeSize.isAccessibilitySize ? 2 : 4), spacing: 8) {
                actionTile("Record", "Voice Message", "mic", highlighted: true) { openComposer("Record") }
                actionTile("Write", "A Note", "pencil") { openComposer("Write") }
                actionTile("Seal & Send", "Choose a Date", "calendar") { openComposer("Schedule") }
                actionTile("My Vault", "All Capsules", "lock.square") { destination = "Vault" }
            }


        }
    }

    @ViewBuilder
    private func secondary(now: Date) -> some View {
        VStack(alignment: .leading, spacing: 22) {
            let sealed = store.capsules
                .filter { !$0.isOpened && !$0.canOpen(at: now) }
                .sorted { ($0.unlockDate ?? .distantFuture) < ($1.unlockDate ?? .distantFuture) }
            let opened = store.capsules
                .filter(\.isOpened)
                .sorted { ($0.openedAt ?? .distantPast) > ($1.openedAt ?? .distantPast) }

            HStack {
                Text("Upcoming Deliveries").font(.headline).foregroundStyle(Palette.ink)
                Spacer()
                Button("See All ›") { destination = "Scheduled" }.font(.subheadline).foregroundStyle(Palette.gold)
            }
            if sealed.isEmpty {
                Text("No upcoming deliveries").font(.subheadline).foregroundStyle(Palette.muted)
                    .frame(maxWidth: .infinity, alignment: .leading).card()
            } else {
                rows(Array(sealed.prefix(1)), now: now)
            }
            HStack(spacing: 8) {
                statistic("envelope", "Total Capsules", store.capsules.count)
                statistic("lock", "Sealed", store.capsules.filter { !$0.isOpened }.count)
                statistic("envelope.open", "Delivered", opened.count)
            }
            Text("“One day, your past will call.”")
                .font(.system(size: 20, design: .serif).italic())
                .foregroundStyle(Palette.ink)
                .frame(maxWidth: .infinity)
                .padding(.vertical, 22)
                .background { Image("Sunrise").resizable().scaledToFill().overlay(Palette.paper.opacity(0.2)) }
                .clipShape(RoundedRectangle(cornerRadius: 18))
            let ready = store.capsules.filter { !$0.isOpened && $0.unlockDate != nil && $0.canOpen(at: now) }
            if !ready.isEmpty {
                SectionTitle(text: "Ready to open")
                rows(ready, now: now)
            }

            let openWhen = store.capsules.filter { !$0.isOpened && $0.openWhenText != nil }
            if !openWhen.isEmpty {
                SectionTitle(text: "Open when…")
                rows(openWhen, now: now)
            }

        }
    }

    private func greeting(_ now: Date) -> String {
        let hour = Calendar.current.component(.hour, from: now)
        let greeting = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening"
        return displayName.isEmpty ? greeting : greeting + ", " + displayName
    }

    private func openComposer(_ focus: String) {
        composer = ComposerRequest(focus: focus)
    }

    private func actionTile(_ title: String, _ subtitle: String, _ symbol: String, highlighted: Bool = false, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            VStack(spacing: 7) {
                Image(systemName: symbol).font(.system(size: 27, weight: .medium))
                    .foregroundStyle(highlighted ? Color.purple.opacity(0.85) : Palette.gold)
                Text(title).font(.caption.weight(.semibold)).foregroundStyle(Palette.ink)
                    .lineLimit(1).minimumScaleFactor(0.65)
                Text(subtitle).font(.caption2).foregroundStyle(Palette.muted)
                    .lineLimit(1).minimumScaleFactor(0.65)
            }
            .padding(.horizontal, 6)
            .frame(maxWidth: .infinity).frame(minHeight: 82)
            .background(RoundedRectangle(cornerRadius: 17).fill(Palette.card))
            .overlay(RoundedRectangle(cornerRadius: 17).stroke(highlighted ? Color.purple : Palette.line, lineWidth: highlighted ? 2 : 1))
            .shadow(color: highlighted ? .purple.opacity(0.65) : .clear, radius: 8)
        }.buttonStyle(.plain)
    }

    private var navigationBar: some View {
        HStack {
            ForEach(["Home", "Record", "Write", "Scheduled", "Vault"], id: \.self) { item in
                Button {
                    if item == "Record" || item == "Write" { openComposer(item) }
                    else { destination = item }
                } label: {
                    VStack(spacing: 5) {
                        Image(systemName: ["Home":"house", "Record":"mic", "Write":"pencil", "Scheduled":"calendar", "Vault":"lock.square"][item] ?? "house")
                            .font(.system(size: 23))
                        if !typeSize.isAccessibilitySize {
                            Text(item).font(.caption2).lineLimit(1).minimumScaleFactor(0.8)
                        }
                    }.foregroundStyle(destination == item ? Palette.gold : Palette.muted)
                    .frame(maxWidth: .infinity, minHeight: 44)
                }.buttonStyle(.plain)
                    .accessibilityLabel(item)
                    .accessibilityAddTraits(destination == item ? .isSelected : [])
                    .accessibilityShowsLargeContentViewer {
                        Label(item, systemImage: ["Home":"house", "Record":"mic", "Write":"pencil", "Scheduled":"calendar", "Vault":"lock.square"][item] ?? "house")
                    }
            }
        }
        .padding(12)
        .background(RoundedRectangle(cornerRadius: 28).fill(Palette.card))
        .overlay(RoundedRectangle(cornerRadius: 28).stroke(Palette.line))
        .padding(.horizontal, 12).padding(.bottom, 4)
    }

    private func collection(now: Date) -> some View {
        VStack(alignment: .leading, spacing: 16) {
            Text(destination == "Vault" ? "My Vault" : "Upcoming Deliveries")
                .font(.system(size: 32, design: .serif)).foregroundStyle(Palette.gold)
            if destination == "Vault" {
                HStack(spacing: 8) {
                    ForEach(["All", "Sealed", "Opened"], id: \.self) { filter in
                        Button { vaultFilter = filter } label: {
                            Text(filter).font(.subheadline.weight(.medium))
                                .foregroundStyle(vaultFilter == filter ? Palette.paper : Palette.ink)
                                .frame(maxWidth: .infinity, minHeight: 44)
                                .background(RoundedRectangle(cornerRadius: 14).fill(vaultFilter == filter ? Palette.gold : Palette.card))
                        }.buttonStyle(.plain)
                            .accessibilityAddTraits(vaultFilter == filter ? .isSelected : [])
                    }
                }
                TextField("Search capsule titles", text: $searchText, prompt: Text("Search capsule titles").foregroundStyle(Palette.muted))
                    .textFieldStyle(.plain).padding(12).foregroundStyle(Palette.ink)
                    .background(RoundedRectangle(cornerRadius: 14).fill(Palette.card))
                    .overlay(RoundedRectangle(cornerRadius: 14).stroke(Palette.line))
                    .accessibilityLabel("Search capsule titles")
            }
            let base = destination == "Vault" ? store.capsules : store.capsules.filter { !$0.isOpened }
            let items = base.filter { capsule in
                (destination != "Vault" || vaultFilter == "All" || (vaultFilter == "Opened" ? capsule.isOpened : !capsule.isOpened))
                && (searchText.isEmpty || capsule.displayTitle.localizedCaseInsensitiveContains(searchText))
            }
            if items.isEmpty { Text("No messages yet").foregroundStyle(Palette.muted) }
            rows(items, now: now)
        }
    }

    private func statistic(_ symbol: String, _ label: String, _ count: Int) -> some View {
        HStack(spacing: 5) {
            Image(systemName: symbol).foregroundStyle(Palette.gold)
            VStack(alignment: .leading, spacing: 2) {
                Text(count.formatted()).font(.headline).foregroundStyle(Palette.ink)
                Text(label).font(.caption2).foregroundStyle(Palette.muted).lineLimit(2)
            }
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 12)
        .background(RoundedRectangle(cornerRadius: 16).fill(Palette.card))
        .overlay(RoundedRectangle(cornerRadius: 16).stroke(Palette.line))
    }

    private func rows(_ capsules: [Capsule], now: Date) -> some View {
        VStack(spacing: 12) {
            ForEach(capsules) { capsule in
                Button { selected = capsule.id } label: {
                    CapsuleRow(capsule: capsule, now: now)
                }
                .buttonStyle(.plain)
            }
        }
    }

    private var emptyState: some View {
        VStack(spacing: 14) {
            CapsuleOrb(opened: false, size: 120)
                .padding(.top, 20)
            Text("Your story starts here")
                .font(.system(size: 20, weight: .semibold, design: .rounded))
                .foregroundStyle(Palette.ink)
            Text("Write or record a memory and choose its opening date. A little piece of today, waiting for tomorrow.")
                .font(.system(size: 14))
                .multilineTextAlignment(.center)
                .foregroundStyle(Palette.muted)
                .padding(.horizontal, 12)
        }
        .frame(maxWidth: .infinity)
    }

    // MARK: Simulator checks

    private func startDemoIfAsked() {
        guard !startedDemo else { return }
        startedDemo = true
        let args = ProcessInfo.processInfo.arguments
        if args.contains("-CapsuleLandscape"),
           let scene = UIApplication.shared.connectedScenes.first as? UIWindowScene {
            scene.requestGeometryUpdate(.iOS(interfaceOrientations: .landscapeRight)) { _ in }
        }
        if args.contains("-CapsuleVault") { destination = "Vault" }
        if args.contains("-CapsuleSettings") { showingAbout = true }
        if args.contains("-CapsuleWelcome") { showingWelcome = true }
        if args.contains("-CapsuleWrite") { composer = ComposerRequest(focus: "Write") }
        if args.contains("-CapsuleCompose") {
            composer = ComposerRequest(focus: "Record")
        } else if args.contains("-CapsuleOpenedDemo") {
            selected = store.capsules.first(where: \.isOpened)?.id
        } else if args.contains("-CapsuleSealedDemo") {
            selected = store.capsules.first(where: { !$0.canOpen(at: Date()) })?.id
        }
    }
}

struct CapsuleRow: View {
    let capsule: Capsule
    let now: Date

    var body: some View {
        let ready = !capsule.isOpened && capsule.unlockDate != nil && capsule.canOpen(at: now)
        HStack(spacing: 14) {
            CapsuleOrb(opened: capsule.isOpened, ready: ready, size: 56, progress: capsule.progress(at: now))
            VStack(alignment: .leading, spacing: 4) {
                Text(capsule.displayTitle)
                    .font(.system(size: 16, weight: .semibold, design: .rounded))
                    .foregroundStyle(Palette.ink)
                    .lineLimit(2)
                    .multilineTextAlignment(.leading)
                Text(capsule.statusLine(at: now))
                    .font(.system(size: 13))
                    .foregroundStyle(ready ? Palette.gold : Palette.muted)
                    .lineLimit(2)
                    .multilineTextAlignment(.leading)
            }
            Spacer(minLength: 0)
            if !capsule.isOpened, let date = capsule.unlockDate, date > now {
                let seconds = Int(ceil(date.timeIntervalSince(now)))
                // A live clock for the last day; whole days before that.
                Text(seconds >= 86_400 ? "\(seconds / 86_400)d"
                     : String(format: "%02d:%02d:%02d", seconds / 3600, (seconds / 60) % 60, seconds % 60))
                    .lineLimit(1)
                    .fixedSize()
                    .font(.system(size: 12, weight: .semibold).monospacedDigit())
                    .foregroundStyle(Palette.ink).padding(7)
                    .background(SwiftUI.Capsule().fill(Color.purple.opacity(0.4)))
            }
            Image(systemName: "chevron.right")
                .font(.system(size: 13, weight: .semibold))
                .foregroundStyle(Palette.muted)
        }
        .card(glow: ready ? Palette.gold : nil)
        .accessibilityElement(children: .combine)
    }
}

struct AboutView: View {
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            List {
                Section {
                    VStack(alignment: .leading, spacing: 8) {
                        HStack(spacing: 12) {
                            Image("EnvelopeBrand").resizable().scaledToFit().frame(width: 52, height: 52)
                                .clipShape(RoundedRectangle(cornerRadius: 12)).accessibilityHidden(true)
                            Text("Dear Tomorrow").font(.system(.title2, design: .serif).weight(.medium)).foregroundStyle(Palette.gold)
                        }
                        Text("Your memories. Yours forever. Create voice messages, videos, letters and photo memories for a future date or a meaningful moment.")
                            .foregroundStyle(.secondary)
                    }
                    .padding(.vertical, 6)
                }
                .listRowBackground(Palette.card)
                BackupSettings().listRowBackground(Palette.card)
                NotificationSettings().listRowBackground(Palette.card)
                StorageSettings().listRowBackground(Palette.card)
                RitualSettings().listRowBackground(Palette.card)
                LockSettings().listRowBackground(Palette.card)
                Section("How it works") {
                    Label("Seal a capsule until a date, and you'll get a notification when it unlocks", systemImage: "calendar")
                    Label("Or seal it as “Open when…” and open it when that moment comes", systemImage: "envelope")
                    Label("Opening dates are enforced by the app using your device clock", systemImage: "lock.fill")
                    Label("Stuck? Tap “Give me a question” for a prompt to answer", systemImage: "sparkles")
                    Label("After opening one, reply to your past self and start a conversation across the years", systemImage: "arrowshape.turn.up.left")
                    Label("Transcribe opened voice messages on supported devices and languages", systemImage: "text.quote")
                    Label("On iPhone Duo, fold the phone closed to seal a capsule, and unfold it to open one that's ready", systemImage: "iphone")
                    Label("Add a written note and photos that appear when you open it", systemImage: "photo.on.rectangle")
                    Label("Record a video instead of a voice message", systemImage: "video")
                    Label("Make a capsule for someone else and send it by Messages, AirDrop or email. The recipient opens the shared file in Dear Tomorrow", systemImage: "gift")
                }
                .listRowBackground(Palette.card)
                Section("Support") {
                    Link("Contact CTNETWORK Studios", destination: URL(string: "mailto:Ctwonderworks@gmail.com")!)
                    Text("Include your app version, iPhone model and iOS version. Please don’t send private capsules or recordings.").font(.footnote)
                }
                .listRowBackground(Palette.card)
                Section("Widgets") {
                    Text("Touch and hold your Home Screen, choose Edit, then Add Widget. Search for Dear Tomorrow and choose a countdown. For the Lock Screen, touch and hold it, choose Customize, then tap the widget area.")
                    Text("Widgets show countdowns and counts, without capsule titles or sender names.")
                }
                .listRowBackground(Palette.card)
                Section("Your data") {
                    Text("Your capsules live on this iPhone and, if iCloud backup is on, in your own private iCloud. There's no account and no Dear Tomorrow server. Shared capsule files are readable outside Dear Tomorrow. Share only with people you trust. Dear Tomorrow does not provide hosted future delivery.")
                        .font(.footnote).foregroundStyle(.secondary)
                }
                .listRowBackground(Palette.card)
                Section {
                    LabeledContent("Version", value: Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? "")
                    LabeledContent("Build", value: Bundle.main.object(forInfoDictionaryKey: "CFBundleVersion") as? String ?? "")
                }
                .listRowBackground(Palette.card)
            }
            .scrollContentBackground(.hidden).background(CosmicBackground())
            .foregroundStyle(Palette.ink)
            .navigationTitle("Settings")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Done") { dismiss() } } }
        }.tint(Palette.gold)
    }
}
