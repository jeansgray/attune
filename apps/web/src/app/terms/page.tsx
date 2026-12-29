import Link from "next/link";
import { SiteNav } from "@/components/AppNav";
import { SUPPORT_EMAIL } from "@/lib/contact";

export default function TermsPage() {
  return (
    <>
      <SiteNav />
      <main className="container section">
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>Terms of Service</h1>
        <p className="meta">Last updated: December 29, 2026</p>
        <div className="panel wide" style={{ lineHeight: 1.6, color: "var(--muted)" }}>
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of Attune. By creating an
            account or using Attune, you agree to these Terms, our{" "}
            <Link href="/aup">Acceptable Use Policy</Link>, and our{" "}
            <Link href="/privacy">Privacy Policy</Link>.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Eligibility</h2>
          <p>
            You must be at least 18 years old and able to form a binding contract. Attune is for
            genuine friendship and romantic connection among adults. You are responsible for the
            accuracy of information you provide and for keeping your account credentials secure.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Your content and permissions</h2>
          <p>
            You retain ownership of the photos, profile text, prompts, and other content you
            submit. By submitting content, you confirm that you own it or have all necessary
            rights and permissions to submit it and allow Attune to display it to the intended
            audience. You grant Attune a limited, non-exclusive, royalty-free license to host,
            store, reproduce, and display that content solely as necessary to operate and
            secure the service, provide the features you choose, and comply with applicable
            law. Private messages and private profile information are not licensed for public
            display or unrelated marketing. The license ends when the content is deleted,
            subject to limited retention described in our Privacy Policy and legal obligations.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Prohibited conduct</h2>
          <p>
            You agree not to use Attune in any way that violates our{" "}
            <Link href="/aup">Acceptable Use Policy</Link> or applicable law. Without limiting
            that policy, you specifically agree that you will not:
          </p>
          <ul style={{ paddingLeft: "1.25rem", marginTop: "0.5rem" }}>
            <li>
              Engage in, promote, solicit, or facilitate human trafficking, sex trafficking, or
              sexual exploitation of any person.
            </li>
            <li>
              Aid, abet, encourage, or incite abuse, harassment, sexual violence, or exploitation
              of any person on or through the platform.
            </li>
            <li>
              Upload or share sexually explicit profile content, child sexual abuse material,
              non-consensual intimate content, or other prohibited material described in our AUP.
            </li>
            <li>
              Run scams, fraud, or deceptive schemes intended to defraud other Attune users.
            </li>
            <li>
              Harass, threaten, impersonate, or harm other users.
            </li>
          </ul>
          <p>
            We may investigate violations, remove content, and suspend or terminate accounts at our
            discretion. We may report serious misconduct to law enforcement or child-safety
            organizations.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Subscriptions</h2>
          <p>
            Free accounts receive limited daily likes. Attune Plus is a paid subscription billed
            through Stripe (web) or Apple / Google (mobile). Renewals and cancellations follow the
            store or Stripe portal rules. Prices shown in-app may include applicable taxes.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Safety and offline interactions</h2>
          <p>
            You are solely responsible for your interactions with other users, including any
            meetings or communications outside Attune. Use block and report tools and exercise
            caution. Attune does not conduct criminal background checks on users.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Disclaimer</h2>
          <p>
            Attune is provided as-is. AI-informed drafts are optional and must be reviewed and approved by the user. Matching suggestions reflect similarity of approved answers and mutual preferences, not predictions of relationship success or guarantees. Neurotype tags are optional self-identification, not medical advice.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, Attune and its operators are not liable for
            conduct of users on or off the platform. Our total liability for any claim arising from
            these Terms or your use of Attune is limited to the amount you paid us in the twelve
            months before the claim, or one hundred U.S. dollars if you have not paid us.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Changes</h2>
          <p>
            We may update these Terms from time to time. Material changes will be posted on this
            page with an updated date. Continued use after changes constitutes acceptance.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Contact</h2>
          <p>
            Questions about these Terms:{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. See our{" "}
            <Link href="/support">Support page</Link> for all contact options.
          </p>

          <p>
            <Link href="/aup">Acceptable Use Policy</Link>
            {" · "}
            <Link href="/privacy">Privacy Policy</Link>
          </p>
        </div>
      </main>
    </>
  );
}
