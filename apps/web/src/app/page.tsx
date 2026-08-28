import Link from "next/link";
import { SiteNav } from "@/components/AppNav";

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main>
        <section className="hero">
          <div className="hero-visual" aria-hidden />
          <div className="container hero-inner">
            <div className="hero-copy">
              <h1 className="brand-hero">Attune</h1>
              <p>
                Friends and dating for neurodivergent adults — matched on sensory
                needs, communication, and social battery, not neurotypical scripts.
              </p>
              <div className="hero-cta">
                <Link className="btn" href="/register">
                  Start matching
                </Link>
                <Link className="btn secondary" href="/login">
                  I have an account
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="container section">
          <h2>Match on how you actually connect</h2>
          <p className="lede">
            Looking for friendship, romance, or something in between — labels are
            optional. Compatibility comes from your Needs Profile: reply pace,
            sensory fit, social energy, and intent.
          </p>

          <div className="mechanism" aria-label="Example compatibility readout">
            <div>
              <h3 style={{ marginTop: 0, fontFamily: "var(--font-display)", fontSize: "1.45rem" }}>
                Needs Profile, not popularity
              </h3>
              <p className="meta" style={{ marginBottom: 0 }}>
                Synthetic example of how Attune ranks fit. Scores are estimates —
                not guarantees or medical advice.
              </p>
            </div>
            <div className="mechanism-sample">
              <div className="mechanism-row">
                <span>Reply pace & processing</span>
                <strong>94</strong>
              </div>
              <div className="mechanism-row">
                <span>Sensory overlap</span>
                <strong>88</strong>
              </div>
              <div className="mechanism-row">
                <span>Social energy / parallel play</span>
                <strong>81</strong>
              </div>
              <div className="mechanism-row">
                <span>Shared interests</span>
                <strong>+6</strong>
              </div>
            </div>
          </div>

          <div className="grid-3" style={{ marginTop: "2.75rem" }}>
            <article className="feature">
              <h3>Friends or romance</h3>
              <p>
                Set intent up front — friendship, queerplatonic, slow-burn romance,
                or exploring. Match with people looking for the same.
              </p>
            </article>
            <article className="feature">
              <h3>Needs profile</h3>
              <p>
                Reply pace, processing time, noise sensitivity, parallel play — set
                what matters, then we rank people who fit.
              </p>
            </article>
            <article className="feature">
              <h3>Attune Plus</h3>
              <p>
                Free daily likes to start. Plus unlocks unlimited likes, who liked
                you, and advanced filters when you&apos;re ready.
              </p>
            </article>
          </div>
        </section>

        <section className="container">
          <div className="cta-band">
            <h2>Build your Needs Profile</h2>
            <p>
              Photos, prompts, and sensory preferences — then Discover ranked by
              fit. Direct communication, consent, no masking pressure.
            </p>
            <div className="hero-cta" style={{ justifyContent: "center" }}>
              <Link className="btn" href="/register">
                Create account
              </Link>
              <Link className="btn secondary" href="/plus">
                See Plus
              </Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="container">
          <span>Attune — friends & dating for ND connection</span>
          <span>
            <Link href="/support">Support</Link>
            {" · "}
            <Link href="/privacy">Privacy</Link>
            {" · "}
            <Link href="/terms">Terms</Link>
            {" · "}
            <Link href="/aup">Acceptable Use</Link>
          </span>
        </div>
      </footer>
    </>
  );
}
