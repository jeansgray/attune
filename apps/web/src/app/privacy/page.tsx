import Link from "next/link";
import { SiteNav } from "@/components/AppNav";
import { PRIVACY_EMAIL, SUPPORT_EMAIL } from "@/lib/contact";

export default function PrivacyPage() {
  return (
    <>
      <SiteNav />
      <main className="container section">
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>Privacy Policy</h1>
        <p className="meta">Last updated: December 28, 2026</p>
        <div className="panel wide" style={{ lineHeight: 1.6, color: "var(--muted)" }}>
          <p>
            Attune (“we”) helps adults find compatible connections. This policy
            explains what we collect and how we use it.
          </p>
          <h2 style={{ color: "var(--ink)" }}>What we collect</h2>
          <p>
            Account info (email, password hash), profile details you provide (bio, photos, optional
            neurotype tags, needs profile, prompts), usage data (likes, matches, messages), and
            billing status from Stripe / Apple / Google (not full card numbers). If you choose to create Compatibility DNA, we store the eight structured questionnaire answers, your stated matching preferences, source and consent timestamp. We do not ask for ChatGPT credentials, connect to ChatGPT accounts, or store raw conversation transcripts.
          </p>
          <h2 style={{ color: "var(--ink)" }}>How we use it</h2>
          <p>
            To power matching, messaging, safety tools, subscriptions, and product improvement. Other members see compatibility estimates, a limited explanation, and the profile information you choose to publish, not your individual DNA answers or dating preferences. We
            do not sell personal data.
          </p>
          <h2 style={{ color: "var(--ink)" }}>Sharing</h2>
          <p>
            Service providers that process data on our behalf (hosting, email, payment processors).
            We may disclose information if required by law or to prevent harm.
          </p>
          <h2 style={{ color: "var(--ink)" }}>Your choices</h2>
          <p>
            You can edit or delete your Compatibility DNA on the Your DNA page, update or delete profile content, cancel subscriptions via Stripe / App Store /
            Play Store, and delete your account anytime in Settings (or email{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>).
          </p>
          <h2 style={{ color: "var(--ink)" }}>Contact</h2>
          <p>
            Privacy inquiries:{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. General support:{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. See also our{" "}
            <Link href="/support">Support page</Link>.
          </p>
          <p>
            <Link href="/terms">Terms of Service</Link>
            {" · "}
            <Link href="/aup">Acceptable Use Policy</Link>
          </p>
        </div>
      </main>
    </>
  );
}
