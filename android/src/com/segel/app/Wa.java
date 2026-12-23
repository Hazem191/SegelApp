package com.segel.app;

/**
 * WhatsApp number and link helpers.
 * No Android imports on purpose: the rules are plain Java so they can be unit-tested on a JVM.
 */
public final class Wa {
    private Wa() { }

    /** Digits only, drops a leading 00, and turns a leading 0 into the country code 20 (Egypt). */
    public static String normalize(String phone) {
        if (phone == null) return "";
        StringBuilder b = new StringBuilder();
        for (int i = 0; i < phone.length(); i++) {
            char c = phone.charAt(i);
            if (c >= '0' && c <= '9') b.append(c);
        }
        String p = b.toString();
        if (p.startsWith("00")) p = p.substring(2);
        if (p.startsWith("0")) p = "20" + p.substring(1);
        return p;
    }

    /** whatsapp://send?phone=...&text=... — the form WhatsApp's own app answers. */
    public static String uri(String phone, String text) {
        String p = normalize(phone);
        StringBuilder u = new StringBuilder("whatsapp://send");
        boolean first = true;
        if (!p.isEmpty()) {
            u.append("?phone=").append(p);
            first = false;
        }
        if (text != null && !text.isEmpty()) {
            u.append(first ? "?" : "&").append("text=").append(enc(text));
        }
        return u.toString();
    }

    /** Percent-encoding for a query value; spaces as %20, so Arabic text survives intact. */
    public static String enc(String s) {
        try {
            return java.net.URLEncoder.encode(s, "UTF-8").replace("+", "%20");
        } catch (Exception e) {
            return s;
        }
    }
}
