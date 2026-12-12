import SwiftUI
import WidgetKit

struct CountdownEntry: TimelineEntry {
    let date: Date
    let summary: WidgetSummary?
}

struct CountdownProvider: TimelineProvider {
    func placeholder(in context: Context) -> CountdownEntry {
        CountdownEntry(date: Date(), summary: .sample)
    }

    func getSnapshot(in context: Context, completion: @escaping (CountdownEntry) -> Void) {
        completion(CountdownEntry(date: Date(), summary: WidgetSummary.load() ?? (context.isPreview ? .sample : nil)))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<CountdownEntry>) -> Void) {
        let now = Date()
        let summary = WidgetSummary.load()
        // One entry per day so the day count stays right; refresh right when the next capsule lands.
        var entries: [CountdownEntry] = []
        let start = Calendar.current.startOfDay(for: now)
        for day in 0..<7 {
            let date = day == 0 ? now : Calendar.current.date(byAdding: .day, value: day, to: start) ?? now
            entries.append(CountdownEntry(date: date, summary: summary))
        }
        for date in summary?.upcomingDates ?? [] where date > now && date < start.addingTimeInterval(7 * 86_400) {
            entries.append(CountdownEntry(date: date, summary: summary))
        }
        entries.sort { $0.date < $1.date }
        var refresh = Calendar.current.date(byAdding: .day, value: 7, to: start) ?? now.addingTimeInterval(86_400)
        if let next = summary?.nextDate(at: now), next > now, next < refresh { refresh = next }
        completion(Timeline(entries: entries, policy: .after(refresh)))
    }
}

private enum Look {
    static let gold = Color(red: 0.90, green: 0.79, blue: 0.59)
    static let ink = Color(red: 0.97, green: 0.95, blue: 0.91)
    static let muted = Color(red: 0.83, green: 0.79, blue: 0.85)
    static let background = LinearGradient(colors: [Color(red: 0.16, green: 0.10, blue: 0.28),
                                                     Color(red: 0.07, green: 0.05, blue: 0.13)],
                                           startPoint: .topLeading, endPoint: .bottomTrailing)
}

struct CountdownView: View {
    @Environment(\.widgetFamily) private var family
    let entry: CountdownEntry

    private var readyCount: Int {
        guard let summary = entry.summary else { return 0 }
        return summary.readyCount(at: entry.date)
    }

    private var days: Int? {
        guard let date = entry.summary?.nextDate(at: entry.date) else { return nil }
        return WidgetSummary.daysUntil(date, from: entry.date)
    }

    private var dayLine: String {
        guard let days else { return "" }
        switch days {
        case 0: return "Ready to open"
        case 1: return "Less than a day to go"
        default: return "\(days) days to go"
        }
    }

    var body: some View {
        switch family {
        case .accessoryInline:
            if let days {
                Text("Dear Tomorrow · \(days == 0 ? "a memory is ready" : "\(days)d to go")")
            } else {
                Text("Dear Tomorrow")
            }
        case .accessoryCircular:
            ZStack {
                AccessoryWidgetBackground()
                VStack(spacing: 0) {
                    Image(systemName: "envelope.fill").font(.system(size: 10))
                    Text(readyCount > 0 ? "Ready" : days.map(String.init) ?? "–")
                        .font(.system(size: 20, weight: .bold, design: .rounded))
                        .minimumScaleFactor(0.5)
                    Text(readyCount > 0 ? "to open" : "days").font(.system(size: 9))
                }
            }
        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 1) {
                Label("Dear Tomorrow", systemImage: "envelope.fill")
                    .font(.system(size: 12, weight: .semibold))
                if readyCount > 0 {
                    Text("\(readyCount) ready to open").font(.system(size: 15, weight: .bold))
                } else if entry.summary?.nextDate != nil {
                    Text("Your next memory").font(.system(size: 13)).lineLimit(1)
                    Text(dayLine).font(.system(size: 15, weight: .bold))
                } else {
                    Text("No upcoming memories").font(.system(size: 13))
                }
            }
        default:
            home
        }
    }

    private var home: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack(spacing: 6) {
                Image(systemName: "envelope.fill")
                Text("DEAR TOMORROW").font(.system(size: 10, weight: .semibold)).tracking(1.2)
            }
            .foregroundStyle(Look.gold)

            Spacer(minLength: 0)

            if readyCount > 0 {
                Text("\(readyCount)")
                    .font(.system(size: 40, weight: .bold, design: .serif))
                    .foregroundStyle(Look.gold)
                Text(readyCount == 1 ? "capsule is ready to open" : "capsules are ready to open")
                    .font(.system(size: 13, weight: .medium))
                    .foregroundStyle(Look.ink)
            } else if let summary = entry.summary, summary.nextDate != nil, let days {
                Text(days == 0 ? "Today" : "\(days)")
                    .font(.system(size: 40, weight: .bold, design: .serif))
                    .foregroundStyle(Look.gold)
                    .minimumScaleFactor(0.6)
                Text(days == 0 ? "a capsule lands" : days == 1 ? "day to go" : "days to go")
                    .font(.system(size: 12, weight: .medium))
                    .foregroundStyle(Look.muted)
                Text("Your next memory")
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(Look.ink)
                    .lineLimit(family == .systemSmall ? 2 : 1)
                if family != .systemSmall, summary.sealedCount > 1 {
                    Text("\(summary.sealedCount) capsules waiting")
                        .font(.system(size: 11))
                        .foregroundStyle(Look.muted)
                }
            } else {
                Text("No upcoming memories")
                    .font(.system(size: 17, weight: .semibold, design: .serif))
                    .foregroundStyle(Look.ink)
                Text("Record a message for future you.")
                    .font(.system(size: 12))
                    .foregroundStyle(Look.muted)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct DearTomorrowCountdown: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "DearTomorrowCountdown", provider: CountdownProvider()) { entry in
            CountdownView(entry: entry)
                .containerBackground(for: .widget) { Look.background }
        }
        .configurationDisplayName("Next capsule")
        .description("Counts down to the next capsule that lands.")
        .supportedFamilies([.systemSmall, .systemMedium, .accessoryCircular, .accessoryRectangular, .accessoryInline])
    }
}

@main
struct DearTomorrowWidgets: WidgetBundle {
    var body: some Widget {
        DearTomorrowCountdown()
    }
}
