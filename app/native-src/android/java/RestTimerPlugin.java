package com.ygorfagundes.ginou;

import android.Manifest;
import android.app.AlarmManager;
import android.app.NotificationManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;
import androidx.core.app.NotificationManagerCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import org.json.JSONObject;

/** Bridge between Ginou's web rest timer and the Android Lock Screen notification. */
@CapacitorPlugin(
    name = "RestTimer",
    permissions = { @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS }) }
)
public class RestTimerPlugin extends Plugin {
    private static RestTimerPlugin inst;
    private static volatile boolean foreground = false;

    @Override
    public void load() { inst = this; foreground = true; }

    @Override
    protected void handleOnResume() { super.handleOnResume(); foreground = true; }

    @Override
    protected void handleOnPause() { super.handleOnPause(); foreground = false; }

    static boolean isForeground() { return foreground; }

    static void emit() {
        RestTimerPlugin p = inst;
        if (p == null || p.getBridge() == null) return;
        try { p.notifyListeners("restChanged", p.payload()); } catch (Exception ignored) {}
    }

    JSObject payload() {
        Context c = getContext();
        JSObject o = new JSObject();
        o.put("rev", RestStore.rev(c));
        JSONObject s = RestStore.load(c);
        o.put("state", s == null ? JSONObject.NULL : s);
        return o;
    }

    @PluginMethod
    public void update(PluginCall call) {
        JSObject s = null;
        try { if (call.getData().has("state") && !call.getData().isNull("state")) s = call.getObject("state"); } catch (Exception ignored) {}
        int rev = call.getInt("rev", 0);
        JSONObject st = null;
        if (s != null) { try { st = new JSONObject(s.toString()); } catch (Exception ignored) {} }
        RestEngine.setFromApp(getContext(), st, rev);
        call.resolve(payload());
    }

    @PluginMethod
    public void getState(PluginCall call) { call.resolve(payload()); }

    @PluginMethod
    public void status(PluginCall call) {
        Context c = getContext();
        JSObject o = new JSObject();
        o.put("platform", "android");
        boolean enabled = NotificationManagerCompat.from(c).areNotificationsEnabled();
        String n = enabled ? "granted" : (Build.VERSION.SDK_INT >= 33 && getPermissionState("notifications") == PermissionState.PROMPT ? "prompt" : "denied");
        o.put("notifications", n);
        boolean exact = true;
        if (Build.VERSION.SDK_INT >= 31) {
            AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
            exact = am != null && am.canScheduleExactAlarms();
        }
        o.put("exactAlarms", exact);
        PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE);
        o.put("batteryUnrestricted", pm != null && pm.isIgnoringBatteryOptimizations(c.getPackageName()));
        boolean promoted = false;
        if (Build.VERSION.SDK_INT >= 36) {
            try {
                NotificationManager nm = c.getSystemService(NotificationManager.class);
                promoted = (Boolean) NotificationManager.class.getMethod("canPostPromotedNotifications").invoke(nm);
            } catch (Exception ignored) {}
        }
        o.put("liveUpdates", promoted);
        o.put("liveUpdatesSupported", Build.VERSION.SDK_INT >= 36);
        call.resolve(o);
    }

    @PluginMethod
    public void requestPermission(PluginCall call) {
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("notifications") != PermissionState.GRANTED) {
            requestPermissionForAlias("notifications", call, "permissionDone");
        } else {
            status(call);
        }
    }

    @PermissionCallback
    private void permissionDone(PluginCall call) { status(call); }

    @PluginMethod
    public void openSettings(PluginCall call) {
        Context c = getContext();
        String what = call.getString("what", "notifications");
        Intent i;
        if ("exact".equals(what) && Build.VERSION.SDK_INT >= 31) {
            i = new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + c.getPackageName()));
        } else if ("battery".equals(what)) {
            i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + c.getPackageName()));
        } else if ("liveUpdates".equals(what) && Build.VERSION.SDK_INT >= 36) {
            i = new Intent("android.settings.MANAGE_APP_PROMOTED_NOTIFICATIONS").putExtra(Settings.EXTRA_APP_PACKAGE, c.getPackageName());
        } else {
            i = new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, c.getPackageName());
        }
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try { c.startActivity(i); } catch (Exception e) {
            Intent f = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + c.getPackageName()));
            f.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            try { c.startActivity(f); } catch (Exception ignored) {}
        }
        call.resolve();
    }
}
