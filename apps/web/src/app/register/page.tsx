"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { latestAllowedBirthYear, MIN_AGE, MIN_BIRTH_YEAR } from "@attune/shared";
import { SiteNav } from "@/components/AppNav";
import { api, setToken } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const maxYear = useMemo(() => latestAllowedBirthYear(), []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const form = new FormData(e.currentTarget);
    const birthYear = Number(form.get("birthYear"));
    try {
      const res = await api<{ accessToken: string }>("/auth/register", {
        method: "POST",
        auth: false,
        body: JSON.stringify({
          email: form.get("email"),
          password: form.get("password"),
          displayName: form.get("displayName"),
          birthYear,
          termsAccepted: form.get("adultConsent") === "on",
        }),
      });
      setToken(res.accessToken);
      router.push("/onboarding");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <SiteNav />
      <main className="container">
        <form className="auth-panel" onSubmit={onSubmit}>
          <h1>Join Attune</h1>
          <p className="meta">
            Build your Compatibility DNA and meet people whose values and communication fit yours. You must be {MIN_AGE}+.
          </p>
          {error ? <p className="error">{error}</p> : null}
          <div className="field">
            <label htmlFor="displayName">Display name</label>
            <input id="displayName" name="displayName" required maxLength={40} autoComplete="nickname" />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
            />
            <p className="meta" style={{ marginTop: "0.35rem" }}>
              At least 8 characters.
            </p>
          </div>
          <div className="field">
            <label htmlFor="birthYear">Birth year</label>
            <input
              id="birthYear"
              name="birthYear"
              type="number"
              required
              min={MIN_BIRTH_YEAR}
              max={maxYear}
              placeholder={`e.g. ${maxYear - 5}`}
            />
            <p className="meta" style={{ marginTop: "0.35rem" }}>
              Attune is for adults {MIN_AGE} and over (born {maxYear} or earlier).
            </p>
          </div>
          <label className="dna-consent"><input type="checkbox" name="adultConsent" required/><span>I confirm I am 18 or older and agree to the <Link href="/terms">Terms</Link> and <Link href="/privacy">Privacy Policy</Link>.</span></label>
          <button className="btn" type="submit" disabled={loading} style={{ width: "100%" }}>
            {loading ? "Creating…" : "Create account"}
          </button>
          <p className="meta" style={{ marginTop: "1rem" }}>
            Already have an account? <Link className="link-teal" href="/login">Log in</Link>
          </p>
          <p className="meta" style={{ marginTop: "0.75rem", fontSize: "0.85rem" }}>
            By joining you agree to our <Link className="link-teal" href="/terms">Terms</Link>,{" "}
            <Link className="link-teal" href="/aup">Acceptable Use Policy</Link>, and{" "}
            <Link className="link-teal" href="/privacy">Privacy Policy</Link>.
          </p>
        </form>
      </main>
    </>
  );
}
