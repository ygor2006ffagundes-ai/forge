package com.ygorfagundes.ginou;

import android.content.Context;
import org.json.JSONObject;

/** Changes to the rest timer, from the app or from the notification buttons. */
public final class RestEngine {
    private RestEngine() {}

    static long now() { return System.currentTimeMillis(); }

    public static int left(JSONObject s) {
        if (s == null) return 0;
        if (s.optBoolean("paused")) return Math.max(0, s.optInt("left"));
        return (int) Math.max(0, Math.ceil((s.optDouble("end", 0) - now()) / 1000.0));
    }

    public static void adjust(Context c, int d) {
        JSONObject s = RestStore.load(c);
        if (s == null) return;
        try {
            long n = now();
            if (s.optBoolean("paused")) {
                int l = Math.max(0, s.optInt("left") + d);
                s.put("left", l);
                if (d > 0) s.put("dur", Math.max(s.optInt("dur", 1), l));
            } else if (left(s) == 0) {
                if (d <= 0) return;
                s.put("end", (double) (n + d * 1000L));
                s.put("dur", d);
                s.put("fired", false);
            } else {
                double end = Math.max(n, s.optDouble("end") + d * 1000.0);
                s.put("end", end);
                s.put("dur", Math.max(Math.max(left(s), s.optInt("dur", 1) + d), 1));
                if (left(s) == 0) s.put("fired", false);
            }
        } catch (Exception ignored) {}
        commit(c, s);
    }

    public static void toggle(Context c) {
        JSONObject s = RestStore.load(c);
        if (s == null) return;
        try {
            boolean paused = s.optBoolean("paused");
            if (!paused && left(s) == 0) return;
            if (paused) { s.put("end", (double) (now() + s.optInt("left") * 1000L)); s.put("paused", false); }
            else { s.put("left", left(s)); s.put("paused", true); }
        } catch (Exception ignored) {}
        commit(c, s);
    }

    public static void skip(Context c) { commit(c, null); }

    /** The alarm at the end time: switch to "Ready" and alert (unless Ginou is open, where the app chimes). */
    public static void fire(Context c) {
        JSONObject s = RestStore.load(c);
        if (s == null || s.optBoolean("paused") || left(s) > 0) { RestNotifier.render(c, s, false); return; }
        if (s.optBoolean("fired")) return;
        try { s.put("fired", true); } catch (Exception ignored) {}
        RestStore.save(c, s);
        RestNotifier.render(c, s, !RestTimerPlugin.isForeground());
        RestTimerPlugin.emit();
    }

    static void commit(Context c, JSONObject s) {
        int r = RestStore.rev(c) + 1;
        try { if (s != null) s.put("rev", r); } catch (Exception ignored) {}
        RestStore.setRev(c, r);
        RestStore.save(c, s);
        RestNotifier.render(c, s, false);
        RestTimerPlugin.emit();
    }

    public static void setFromApp(Context c, JSONObject s, int rev) {
        JSONObject prev = RestStore.load(c);
        boolean wasReady = prev != null && prev.optBoolean("fired");
        boolean nowReady = s != null && !s.optBoolean("paused") && left(s) == 0;
        RestStore.setRev(c, Math.max(RestStore.rev(c), rev));
        try { if (nowReady && s != null) s.put("fired", true); } catch (Exception ignored) {}
        RestStore.save(c, s);
        // Ginou may notice the end a moment before the alarm does: alert here if nobody is looking at the app.
        RestNotifier.render(c, s, nowReady && !wasReady && !RestTimerPlugin.isForeground());
    }
}
