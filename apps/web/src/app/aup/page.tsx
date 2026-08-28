import Link from "next/link";
import { SiteNav } from "@/components/AppNav";
import { SAFETY_EMAIL } from "@/lib/contact";

export default function AupPage() {
  return (
    <>
      <SiteNav />
      <main className="container section">
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}>
          Acceptable Use Policy
        </h1>
        <p className="meta">Last updated: August 28, 2026</p>
        <div className="panel wide" style={{ lineHeight: 1.6, color: "var(--muted)" }}>
          <p>
            Attune is a community for adults seeking genuine friendship and romantic connection.
            This Acceptable Use Policy (&ldquo;AUP&rdquo;) describes what you may and may not do on
            Attune. By using Attune, you agree to follow this policy in addition to our{" "}
            <Link href="/terms">Terms of Service</Link>.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Age requirement</h2>
          <p>
            Attune is strictly for adults. You must be at least 18 years old to create an account,
            use the service, or appear in any profile, photo, message, or other content. You may not
            misrepresent your age, use another person&apos;s account, or create an account on behalf
            of anyone under 18. We may request age verification and will remove accounts that do
            not meet this requirement.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Illegal activity</h2>
          <p>
            You may not use Attune to plan, promote, or engage in any activity that violates
            applicable local, state, national, or international law. This includes, without
            limitation, fraud, identity theft, stalking, harassment, threats of violence, theft,
            money laundering, and the sale or distribution of illegal goods or services. We
            cooperate with law enforcement when required or when we believe disclosure is necessary
            to prevent harm.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Prohibited content and behavior</h2>
          <p>The following are strictly prohibited on Attune:</p>
          <ul style={{ paddingLeft: "1.25rem", marginTop: "0.5rem" }}>
            <li>
              <strong style={{ color: "var(--ink)" }}>Sexually explicit profile content.</strong>{" "}
              Nudity, pornography, or sexually explicit images, videos, audio, or text in profiles,
              prompts, messages, or other public or private areas of the platform.
            </li>
            <li>
              <strong style={{ color: "var(--ink)" }}>
                Child sexual exploitation or abuse (CSEA).
              </strong>{" "}
              Any content that sexualizes, exploits, or endangers minors; any attempt to contact,
              groom, or solicit minors; or any possession or distribution of child sexual abuse
              material. We report apparent CSEA to the National Center for Missing &amp; Exploited
              Children (NCMEC) and relevant authorities.
            </li>
            <li>
              <strong style={{ color: "var(--ink)" }}>Sexual violence.</strong> Content that
              depicts, glorifies, promotes, or threatens sexual assault, rape, or other non-consensual
              sexual acts.
            </li>
            <li>
              <strong style={{ color: "var(--ink)" }}>Non-consensual content.</strong> Sharing
              intimate images, recordings, or information about another person without their explicit
              consent (&ldquo;revenge porn&rdquo;), or impersonating another person to deceive
              users.
            </li>
            <li>
              <strong style={{ color: "var(--ink)" }}>
                Human trafficking and sexual exploitation.
              </strong>{" "}
              Using Attune to recruit, advertise, transport, harbor, or facilitate prostitution,
              escort services, sugar arrangements intended to exploit vulnerable users, or any form
              of human or sex trafficking.
            </li>
            <li>
              <strong style={{ color: "var(--ink)" }}>Scams and fraud.</strong> Deceptive schemes
              intended to defraud Attune users, including romance scams, phishing, requests for
              money or financial information under false pretenses, investment fraud, and promotion
              of third-party services designed to steal from users.
            </li>
            <li>
              <strong style={{ color: "var(--ink)" }}>Harassment and hate.</strong> Targeted
              abuse, bullying, slurs, or discrimination based on protected characteristics.
            </li>
            <li>
              <strong style={{ color: "var(--ink)" }}>Spam and manipulation.</strong> Bulk
              messaging, fake profiles, bot activity, or attempts to manipulate matching or
              messaging systems.
            </li>
          </ul>

          <h2 style={{ color: "var(--ink)" }}>Reporting and enforcement</h2>
          <p>
            Use in-app block and report tools when you encounter violations. We review reports and
            may remove content, warn users, suspend or permanently ban accounts, and preserve
            information for legal requests. Serious violations — especially involving minors,
            trafficking, or credible threats — may be reported to law enforcement.
          </p>

          <h2 style={{ color: "var(--ink)" }}>Contact</h2>
          <p>
            Questions about this policy:{" "}
            <a href={`mailto:${SAFETY_EMAIL}`}>{SAFETY_EMAIL}</a>. For privacy-related requests,
            see our <Link href="/privacy">Privacy Policy</Link>. For general help, see{" "}
            <Link href="/support">Support</Link>.
          </p>
          <p>
            <Link href="/terms">Terms of Service</Link>
            {" · "}
            <Link href="/privacy">Privacy Policy</Link>
          </p>
        </div>
      </main>
    </>
  );
}
