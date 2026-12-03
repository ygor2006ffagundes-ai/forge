package com.ygorfagundes.ginou;

import android.content.Context;
import android.content.SharedPreferences;
import org.json.JSONObject;

/** The one shared rest timer, saved so the countdown survives the app being closed. */
public final class RestStore {
    private static final String P = "ginou_rest";
    private RestStore() {}

    private static SharedPreferences sp(Context c) { return c.getSharedPreferences(P, Context.MODE_PRIVATE); }

    public static JSONObject load(Context c) {
        String s = sp(c).getString("state", null);
        if (s == null) return null;
        try { return new JSONObject(s); } catch (Exception e) { return null; }
    }

    public static void save(Context c, JSONObject o) {
        SharedPreferences.Editor e = sp(c).edit();
        if (o == null) e.remove("state"); else e.putString("state", o.toString());
        e.commit();
    }

    public static int rev(Context c) { return sp(c).getInt("rev", 0); }
    public static void setRev(Context c, int r) { sp(c).edit().putInt("rev", r).commit(); }
}
