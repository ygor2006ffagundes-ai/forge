// Buttons on the Lock Screen and in the Dynamic Island (iOS 17+).
// LiveActivityIntent runs in the Ginou app's process in the background, without opening the app.
import Foundation
import AppIntents

@available(iOS 17.0, *)
public struct RestAdjustIntent: LiveActivityIntent {
    public static var title: LocalizedStringResource = "Change rest time"
    @Parameter(title: "Seconds") public var seconds: Int
    public init() { self.seconds = 15 }
    public init(seconds: Int) { self.seconds = seconds }
    public func perform() async throws -> some IntentResult {
        await RestEngine.adjust(seconds)
        return .result()
    }
}

@available(iOS 17.0, *)
public struct RestToggleIntent: LiveActivityIntent {
    public static var title: LocalizedStringResource = "Pause or resume rest"
    public init() {}
    public func perform() async throws -> some IntentResult {
        await RestEngine.toggle()
        return .result()
    }
}

@available(iOS 17.0, *)
public struct RestSkipIntent: LiveActivityIntent {
    public static var title: LocalizedStringResource = "Skip rest"
    public init() {}
    public func perform() async throws -> some IntentResult {
        await RestEngine.skip()
        return .result()
    }
}
