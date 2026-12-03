package com.ygorfagundes.ginou;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import org.json.JSONObject;

/** Handles the notification buttons and the end-of-rest alarm, even when Ginou is closed. */
public class RestReceiver extends BroadcastReceiver {
    public static final String ADD = "com.ygorfagundes.ginou.REST_ADD";
    public static final String SUB = "com.ygorfagundes.ginou.REST_SUB";
    public static final String TOGGLE = "com.ygorfagundes.ginou.REST_TOGGLE";
    public static final String SKIP = "com.ygorfagundes.ginou.REST_SKIP";
    public static final String END = "com.ygorfagundes.ginou.REST_END";

    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if (a == null) return;
        JSONObject s = RestStore.load(c);
        int step = s == null ? 15 : s.optInt("step", 15);
        switch (a) {
            case ADD: RestEngine.adjust(c, step); break;
            case SUB: RestEngine.adjust(c, -step); break;
            case TOGGLE: RestEngine.toggle(c); break;
            case SKIP: RestEngine.skip(c); break;
            case END: RestEngine.fire(c); break;
            default: break;
        }
    }
}
