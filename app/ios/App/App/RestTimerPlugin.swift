// Bridge between Ginou's web rest timer and the iPhone Lock Screen (Live Activity + end-of-rest alert).
import Foundation
import UIKit
import Capacitor
import UserNotifications
#if canImport(ActivityKit)
import ActivityKit
#endif

@objc(RestTimerPlugin)
public class RestTimerPlugin: CAPPlugin, CAPBridgedPlugin, UNUserNotificationCenterDelegate {
    public let identifier = "RestTimerPlugin"
    public let jsName = "RestTimer"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "update", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getState", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "status", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "requestPermission", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openSettings", returnType: CAPPluginReturnPromise)
    ]
    private var observer: NSObjectProtocol?

    override public func load() {
        UNUserNotificationCenter.current().delegate = self
        observer = NotificationCenter.default.addObserver(forName: .ginouRestChanged, object: nil, queue: .main) { [weak self] _ in
            guard let self = self else { return }
            self.notifyListeners("restChanged", data: self.payload())
        }
    }

    deinit { if let o = observer { NotificationCenter.default.removeObserver(o) } }

    func payload() -> [String: Any] {
        var o: [String: Any] = ["rev": RestStore.rev]
        if let s = RestStore.load(), let d = try? JSONEncoder().encode(s), let j = try? JSONSerialization.jsonObject(with: d) {
            o["state"] = j
        } else {
            o["state"] = NSNull()
        }
        return o
    }

    @objc func update(_ call: CAPPluginCall) {
        let rev = call.getInt("rev") ?? 0
        var st: RestState? = nil
        if let obj = call.getObject("state"), JSONSerialization.isValidJSONObject(obj),
           let d = try? JSONSerialization.data(withJSONObject: obj) {
            st = try? JSONDecoder().decode(RestState.self, from: d)
        }
        Task {
            await RestEngine.setFromApp(st, rev: rev)
            call.resolve(self.payload())
        }
    }

    @objc func getState(_ call: CAPPluginCall) { call.resolve(payload()) }

    @objc func status(_ call: CAPPluginCall) {
        UNUserNotificationCenter.current().getNotificationSettings { set in
            var la = false, laSupported = false, buttons = false
            if #available(iOS 16.2, *) { laSupported = true; la = ActivityAuthorizationInfo().areActivitiesEnabled }
            if #available(iOS 17.0, *) { buttons = true }
            let n: String
            switch set.authorizationStatus {
            case .authorized, .provisional, .ephemeral: n = "granted"
            case .denied: n = "denied"
            default: n = "prompt"
            }
            call.resolve(["platform": "ios", "notifications": n, "liveActivities": la,
                          "liveActivitiesSupported": laSupported, "buttons": buttons])
        }
    }

    @objc func requestPermission(_ call: CAPPluginCall) {
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { _, _ in
            self.status(call)
        }
    }

    @objc func openSettings(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let u = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(u) }
            call.resolve()
        }
    }

    // While Ginou is open, the in-app card and chime handle the end of rest: no duplicate banner.
    public func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification,
                                       withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void) {
        completionHandler([])
    }

    public func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse,
                                       withCompletionHandler completionHandler: @escaping () -> Void) {
        completionHandler()
    }
}
