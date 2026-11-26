import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { SFLogo } from "../components/SFLogo";
import { TextButton } from "../components/UI";
import { COLORS, FONT_SERIF, FONT_SANS_LIGHT, FONT_SANS_MED } from "../lib/theme";

const Section: React.FC<{ h: string; children: React.ReactNode }> = ({ h, children }) => (
  <View style={{ marginTop: 20, marginBottom: 6 }}>
    <Text style={styles.h3}>{h}</Text>
    {children}
  </View>
);
const P: React.FC<{ children: React.ReactNode }> = ({ children }) => <Text style={styles.p}>{children}</Text>;

export const Terms: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <ScrollView style={styles.screen} contentContainerStyle={styles.inner}>
    <TextButton title="← Back" onPress={onBack} style={{ marginBottom: 20 }} />
    <View style={{ alignItems: "center", marginBottom: 14 }}>
      <SFLogo size={36} glow />
    </View>
    <Text style={styles.title}>Terms & Conditions</Text>
    <Text style={styles.date}>Effective Date: June 2025</Text>

    <Section h="1. Acceptance of Terms">
      <P>By creating an account or using Serene Flow, you agree to these Terms & Conditions. If you do not agree, please do not use the app.</P>
    </Section>
    <Section h="2. Purpose of Serene Flow">
      <P>Serene Flow is a personal wellness and self-reflection app designed to support relaxation, mindfulness, journaling, mood tracking, and community connection. It is intended for general wellbeing purposes only.</P>
      <P>Serene Flow is not a substitute for professional medical, psychological, or crisis care. If you are experiencing a medical or mental health emergency, please contact a licensed professional or local emergency services immediately.</P>
    </Section>
    <Section h="3. User Responsibilities">
      <P>You are responsible for:</P>
      <P>• Keeping your account credentials confidential and secure.</P>
      <P>• Providing accurate information when creating your account.</P>
      <P>• All content you create, post, or share within the app, including journal entries and Spaces posts.</P>
      <P>• Using the app in a manner consistent with these Terms and applicable laws.</P>
    </Section>
    <Section h="4. Community Guidelines (Spaces)">
      <P>Spaces is a shared space for support and connection. To keep it safe for everyone, the following content is strictly prohibited:</P>
      <P>• Bullying, harassment, threats, or hate speech directed at any person or group.</P>
      <P>• Spam, scams, or unsolicited promotional content.</P>
      <P>• Content promoting, encouraging, or describing self-harm, suicide, violence, or illegal activity.</P>
      <P>• Sexually explicit or intimate content of any kind.</P>
      <P>• Sharing of sensitive personal information — including your own or others' addresses, phone numbers, email addresses, passwords, financial information, or government ID numbers.</P>
      <P>Posts that appear to fall into these categories will not be published, and you will see an explanation of why.</P>
    </Section>
    <Section h="5. Respectful Behaviour">
      <P>All interactions within Serene Flow — including Spaces posts, replies, and reactions — should be kind, respectful, and supportive. Treat others the way you would want to be treated in a moment of vulnerability.</P>
    </Section>
    <Section h="6. Content Removal & Account Actions">
      <P>Serene Flow may remove any content that violates these Terms or our community guidelines, with or without prior notice. Accounts that repeatedly violate these rules may be suspended or removed at our discretion.</P>
    </Section>
    <Section h="7. Account Ownership & Responsibility">
      <P>You retain ownership of the content you create. However, by posting in Spaces, you grant Serene Flow the ability to display that content to other users (or anonymously, if you choose) within the app.</P>
    </Section>
    <Section h="8. Disclaimer">
      <P>Serene Flow is provided "as is" without warranties of any kind. While we aim to provide a calming and supportive experience, we cannot guarantee specific outcomes for your mental health or wellbeing. In any crisis, please contact a qualified professional or emergency services.</P>
    </Section>
    <Section h="9. Changes to These Terms">
      <P>We may update these Terms from time to time. Continued use of Serene Flow after changes are made constitutes acceptance of the updated Terms.</P>
    </Section>
    <Section h="10. Contact">
      <P>Questions about these Terms? Email sereneflow27@gmail.com</P>
    </Section>
    <View style={{ height: 30 }} />
  </ScrollView>
);

export const Privacy: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <ScrollView style={styles.screen} contentContainerStyle={styles.inner}>
    <TextButton title="← Back" onPress={onBack} style={{ marginBottom: 20 }} />
    <View style={{ alignItems: "center", marginBottom: 14 }}>
      <SFLogo size={36} glow />
    </View>
    <Text style={styles.title}>Privacy Policy</Text>
    <Text style={styles.date}>Effective Date: June 2025</Text>

    <Section h="1. Our Commitment to Your Privacy">
      <P>Serene Flow was built as a calm, private space for self-reflection. Your privacy and emotional safety are central to how the app works — not an afterthought.</P>
    </Section>
    <Section h="2. Information We Collect">
      <P>• Account information: your name, email address, and password (stored securely as a hashed value), which you provide when creating an account.</P>
      <P>• Profile picture: if you choose to upload one.</P>
      <P>• Wellness data: mood check-ins and breathing exercise selections you record within the app.</P>
      <P>• Journal entries: text you write and save in the Journal feature. These are private to you.</P>
      <P>• Spaces content: posts and replies you choose to share, including whether you post anonymously.</P>
      <P>• Basic usage activity: login timestamps and sign-in counts, used to keep your account secure.</P>
    </Section>
    <Section h="3. How We Use This Information">
      <P>• To provide the core features of the app — journaling, mood tracking, breathing exercises, and Spaces.</P>
      <P>• To keep your account secure and allow you to sign in.</P>
      <P>• To understand overall app usage in aggregate (for example, how many people use the app and how often), so we can improve Serene Flow. This data is aggregated and does not include the content of your journal entries.</P>
    </Section>
    <Section h="4. Journal Privacy">
      <P>Your journal entries are private to you. They are never shown to other users, never displayed in Spaces, and are not reviewed by anyone — including our team — as part of normal app operation.</P>
    </Section>
    <Section h="5. Spaces & Anonymous Posting">
      <P>When you post in Spaces, you can choose to share anonymously. If you post anonymously, your name and identity are not displayed to other users. All Spaces posts pass through an automatic content check before publishing to help keep the space supportive and safe — see our Terms & Conditions for the content rules.</P>
    </Section>
    <Section h="6. Data Storage">
      <P>Your account and app data are stored on Google Cloud infrastructure (Firebase / Cloud Run). Data is stored in the region your Cloud project is configured for.</P>
      <P>The app also stores certain data locally on your device using device storage (localStorage on web, AsyncStorage on mobile):</P>
      <P>• Your session token — to keep you signed in between sessions.</P>
      <P>• Your cached user profile — to restore your session on app launch.</P>
      <P>• Your mood check-in and journal entries — stored locally so they remain accessible offline. Journal data is also stored on our servers.</P>
      <P>• Your Mind Drops favourites — stored locally on your device only.</P>
      <P>• Your "Remember me" preference — if you opt in at sign-in.</P>
      <P>This local data is cleared when you delete your account from the Profile screen. On web browsers, this data is stored in localStorage and is subject to your browser's storage policies. See our Cookie &amp; Storage Policy for more detail.</P>
    </Section>
    <Section h="7. Your Controls">
      <P>• You can edit your display name and profile picture at any time from your Profile.</P>
      <P>• You can edit or delete your own journal entries at any time.</P>
      <P>• You can edit or delete your own Spaces posts and replies at any time.</P>
      <P>• You can delete your account entirely from Profile. When you do, your account information, journal entries, and saved preferences are permanently removed from our servers.</P>
    </Section>
    <Section h="8. Account Deletion & Data Removal">
      <P>Deleting your account is permanent. Once deleted, your account information, journal entries, mood check-ins, and Spaces posts you have authored are all permanently removed. Any replies you have left on other users' posts may remain visible but will no longer be linked to your account or identity.</P>
    </Section>
    <Section h="9. We Do Not Sell Your Data">
      <P>Serene Flow does not sell, rent, or trade your personal information to third parties for marketing or any other purpose.</P>
    </Section>
    <Section h="10. Third-Party Services">
      <P>Serene Flow uses Google Cloud services (including Firebase Authentication and Cloud Run) to operate. These services process data according to Google's own privacy and security policies. We do not share your data with any other third parties.</P>
    </Section>
    <Section h="11. Safety Note">
      <P>If you are experiencing a crisis or having thoughts of self-harm, please reach out to a trusted person in your life or a mental health professional. Serene Flow is a wellness tool and is not equipped to provide emergency support.</P>
    </Section>
    <Section h="12. Contact">
      <P>Privacy questions or requests: sereneflow27@gmail.com</P>
    </Section>
    <Section h="13. Cookie &amp; Storage Policy">
      <P>See our separate Cookie &amp; Storage Policy for full details of what is stored locally on your device and how to clear it.</P>
    </Section>
    <Section h="14. Font Licensing">
      <P>Serene Flow uses the Cormorant Garamond and Jost typefaces. Both are licensed under the SIL Open Font License 1.1 and are bundled within the app — no font files are requested from external servers at runtime.</P>
    </Section>
    <View style={{ height: 30 }} />
  </ScrollView>
);

export const CookiePolicy: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <ScrollView style={styles.screen} contentContainerStyle={styles.inner}>
    <TextButton title="← Back" onPress={onBack} style={{ marginBottom: 20 }} />
    <View style={{ alignItems: "center", marginBottom: 14 }}>
      <SFLogo size={36} glow />
    </View>
    <Text style={styles.title}>Cookie &amp; Storage Policy</Text>
    <Text style={styles.date}>Effective Date: June 2025</Text>

    <Section h="1. What We Store">
      <P>Serene Flow does not use advertising cookies or third-party tracking cookies. The app uses device storage (localStorage on web, AsyncStorage on mobile) solely to make the app function. The following items may be stored on your device:</P>
      <P>• sf_token — your authentication token, used to keep you signed in. Cleared on sign-out or account deletion.</P>
      <P>• sf_current_user — your cached profile (name, email, avatar URL). Cleared on sign-out or account deletion.</P>
      <P>• sf_remember — your "Remember me" preference. Only stored if you opt in. Cleared on sign-out.</P>
      <P>• sf_last_mood — the last mood you selected, used to restore your mood selection. No personal data beyond the mood label (e.g. "Calm").</P>
      <P>• sf_journal_{"{your email}"} — your journal entries, cached locally for offline access. Cleared on account deletion.</P>
      <P>• sf_drops_{"{your email}"} — your saved Mind Drops favourites. Cleared on account deletion.</P>
    </Section>
    <Section h="2. No Advertising or Analytics Cookies">
      <P>Serene Flow contains no advertising, analytics, marketing, or cross-site tracking scripts. No data is shared with advertising platforms or analytics providers.</P>
    </Section>
    <Section h="3. How to Clear Stored Data">
      <P>• On mobile: uninstall the app to clear all locally stored data. You can also delete your account from the Profile screen, which clears server-side data and locally cached data.</P>
      <P>• On web browsers: clear your browser's localStorage for sereneflow.in in your browser settings (usually under Privacy or Developer Tools → Application → Local Storage).</P>
    </Section>
    <Section h="4. Contact">
      <P>Questions about storage or data: sereneflow27@gmail.com</P>
    </Section>
    <View style={{ height: 30 }} />
  </ScrollView>
);

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.bg },
  inner: { padding: 20, paddingTop: 24, maxWidth: 680, width: "100%", alignSelf: "center" },
  title: { fontFamily: FONT_SERIF, fontSize: 26, color: COLORS.text, textAlign: "center", marginBottom: 6 },
  date: { fontFamily: FONT_SANS_LIGHT, fontSize: 12, color: COLORS.textDim, textAlign: "center", marginBottom: 8 },
  h3: { fontFamily: FONT_SANS_MED, fontSize: 14, color: COLORS.text, marginBottom: 6 },
  p: { fontFamily: FONT_SANS_LIGHT, fontSize: 13.5, color: "#C4AFDE", lineHeight: 22, marginBottom: 8 },
});
