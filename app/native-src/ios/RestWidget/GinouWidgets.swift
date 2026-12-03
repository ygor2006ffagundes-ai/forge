// The widget extension's entry point: the rest Live Activity plus a small Home Screen widget.
import SwiftUI
import WidgetKit

struct GinouEntry: TimelineEntry { let date: Date }

struct GinouProvider: TimelineProvider {
    func placeholder(in context: Context) -> GinouEntry { GinouEntry(date: Date()) }
    func getSnapshot(in context: Context, completion: @escaping (GinouEntry) -> Void) { completion(GinouEntry(date: Date())) }
    func getTimeline(in context: Context, completion: @escaping (Timeline<GinouEntry>) -> Void) {
        completion(Timeline(entries: [GinouEntry(date: Date())], policy: .never))
    }
}

struct GinouWidgetView: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Image(systemName: "figure.strengthtraining.traditional")
                .font(.system(size: 26, weight: .bold))
                .foregroundColor(.white)
            Spacer()
            Text("Ginou").font(.system(size: 20, weight: .heavy)).foregroundColor(.white)
            Text("Become who you train to be.").font(.system(size: 12, weight: .semibold)).foregroundColor(.white.opacity(0.85))
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
        .modifier(GinouBackground())
    }
}

struct GinouBackground: ViewModifier {
    func body(content: Content) -> some View {
        if #available(iOS 17.0, *) {
            content.containerBackground(for: .widget) { ginouCoral }
        } else {
            content.padding().background(ginouCoral)
        }
    }
}

struct GinouWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "GinouWidget", provider: GinouProvider()) { _ in GinouWidgetView() }
            .configurationDisplayName("Ginou")
            .description("Open Ginou and start training.")
            .supportedFamilies([.systemSmall])
    }
}

@main
struct GinouWidgets: WidgetBundle {
    var body: some Widget {
        RestLiveActivity()
        GinouWidget()
    }
}
