import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Platform } from "react-native";
import { store } from "../lib/store";
import { COLORS, FONT_SANS_LIGHT } from "../lib/theme";

// ============================================================
// STORAGE NOTICE — Informs users that the app uses device
// storage (localStorage on web, AsyncStorage on mobile) for
// session management and offline caching. This is a notice
// banner, not a consent gate: storage is strictly necessary
// for the app to function (session tokens, offline journal
// cache) so it does not require opt-in consent under the
// ePrivacy Directive's "strictly necessary" exemption.
//
// The notice is shown once per device until dismissed.
// It links to the Cookie & Storage Policy.
// ============================================================

const NOTICE_KEY = "sf_storage_notice_dismissed";

interface StorageNoticeProps {
  onViewPolicy: () => void;
}

export const StorageNotice: React.FC<StorageNoticeProps> = ({ onViewPolicy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show on web — native users are already informed via app store privacy labels.
    if (Platform.OS !== "web") return;
    const dismissed = store.get(NOTICE_KEY, false);
    if (!dismissed) setVisible(true);
  }, []);

  const dismiss = () => {
    store.set(NOTICE_KEY, true);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <View style={styles.banner} accessibilityLabel="Storage notice">
      <Text style={styles.text}>
        Serene Flow stores your session and offline data locally on this device (no tracking or advertising cookies).{" "}
        <Text style={styles.link} onPress={onViewPolicy} accessibilityRole="link">
          Storage Policy
        </Text>
      </Text>
      <TouchableOpacity
        onPress={dismiss}
        style={styles.btn}
        accessibilityRole="button"
        accessibilityLabel="Dismiss storage notice"
      >
        <Text style={styles.btnText}>OK</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(13,7,23,0.97)",
    borderTopWidth: 1,
    borderTopColor: "rgba(207,167,255,0.14)",
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    zIndex: 999,
  },
  text: {
    flex: 1,
    fontFamily: FONT_SANS_LIGHT,
    fontSize: 12,
    color: "rgba(207,167,255,0.6)",
    lineHeight: 18,
  },
  link: {
    color: "#CFA7FF",
    textDecorationLine: "underline",
  },
  btn: {
    backgroundColor: "rgba(207,167,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(207,167,255,0.18)",
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  btnText: {
    color: "#CFA7FF",
    fontFamily: FONT_SANS_LIGHT,
    fontSize: 13,
  },
});
