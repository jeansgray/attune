import Link from "next/link";
import { SiteNav } from "@/components/AppNav";
import { PRIVACY_EMAIL, SAFETY_EMAIL, SUPPORT_EMAIL } from "@/lib/contact";

export default function SupportPage() {
  return (
    <>
      <SiteNav />
      <main className="container section">
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>Support</h1>
        <p className="meta">We typically respond within 2 business days.</p>
        <div className="panel wide" style={{ lineHeight: 1.6, color: "var(--muted)" }}>
          <p>
            Need help with Attune? Reach us at the addresses below. For urgent safety concerns,
            use in-app block and report tools first, then email{" "}
            <a href={`mailto:${SAFETY_EMAIL}`}>{SAFETY_EMAIL}</a>.
          </p>

          <h2 style={{ color: "var(--ink)" }}>General support</h2>
          <p>
            Account access, billing questions, bugs, and product help:{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
          </p>

          <h2 style={{ color: "var(--ink)" }}>Privacy &amp; data</h2>
          <p>
            Privacy requests, data export, or account deletion help:{" "}
            <a href={`mailto:${PRIVACY_EMAIL}`}>{PRIVACY_EMAIL}</a>. You can also delete your
            account anytime in Settings.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Safety &amp; trust</h2>
          <p>
            Report abuse, harassment, scams, or policy violations:{" "}
            <a href={`mailto:${SAFETY_EMAIL}`}>{SAFETY_EMAIL}</a>. See our{" "}
            <Link href="/aup">Acceptable Use Policy</Link> for prohibited behavior.
          </p>

          <p>
            <Link href="/terms">Terms of Service</Link>
            {" · "}
            <Link href="/privacy">Privacy Policy</Link>
            {" · "}
            <Link href="/aup">Acceptable Use Policy</Link>
          </p>
        </div>
      </main>
    </>
  );
}
