"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PLUS_FEATURES, PLUS_PRODUCTS } from "@attune/shared";
import { SiteNav } from "@/components/AppNav";
import { api, getToken } from "@/lib/api";

type Entitlement = {
  isPlus: boolean;
  plan: string;
  currentPeriodEnd: string | null;
  likesRemainingToday: number | null;
  dailyLikeLimit: number;
};

export default function PlusPage() {
  const router = useRouter();
  const [entitlement, setEntitlement] = useState<Entitlement | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function refresh() {
    const e = await api<Entitlement>("/billing/entitlement");
    setEntitlement(e);
  }

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const ok = params.get("success") === "1";
    const sessionId = params.get("session_id");
    setSuccess(false);
    (async () => {
      try {
        if (ok && sessionId) {
          const res = await api<{ confirmed: boolean; entitlement: Entitlement }>(
            "/billing/confirm-session",
            {
              method: "POST",
              body: JSON.stringify({ sessionId }),
            },
          );
          setEntitlement(res.entitlement);
          setSuccess(res.confirmed && res.entitlement.isPlus);
          if (!res.confirmed) setError("Your payment is not confirmed yet. Return here after Stripe completes it.");
          return;
        }
        await refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed");
      }
    })();
  }, [router]);

  async function checkout(productKey: "monthly" | "yearly") {
    setLoading(productKey);
    setError("");
    try {
      const res = await api<{ url: string }>("/billing/checkout", {
        method: "POST",
        body: JSON.stringify({ productKey }),
      });
      if (res.url) window.location.href = res.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setLoading(null);
    }
  }

  async function portal() {
    setLoading("portal");
    try {
      const res = await api<{ url: string }>("/billing/portal", { method: "POST" });
      if (res.url) window.location.href = res.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Portal unavailable");
    } finally {
      setLoading(null);
    }
  }

  return (
    <>
      <SiteNav authed />
      <main className="container">
        <div className="panel wide">
          <div className="plus-hero">
            <h1>Attune Plus</h1>
            <p className="meta">
              More ways to connect, without changing your compatibility ranking.
            </p>
          </div>
          {success ? <p className="score">Welcome to Plus — your subscription is active.</p> : null}
          {error ? <p className="error">{error}</p> : null}

          {entitlement?.isPlus ? (
            <div style={{ marginBottom: "1.5rem" }}>
              <p className="score">You have Attune Plus</p>
              {entitlement.currentPeriodEnd ? (
                <p className="meta">
                  Renews / ends {new Date(entitlement.currentPeriodEnd).toLocaleDateString()}
                </p>
              ) : null}
              <button className="btn secondary" type="button" onClick={() => void portal()}>
                {loading === "portal" ? "Opening…" : "Manage billing"}
              </button>
            </div>
          ) : (
            <p className="meta" style={{ marginBottom: "1.25rem" }}>
              Free plan: {entitlement?.likesRemainingToday ?? "—"} /{" "}
              {entitlement?.dailyLikeLimit ?? 5} likes left today.
            </p>
          )}

          <ul className="plus-features">
            {PLUS_FEATURES.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>

          {!entitlement?.isPlus ? (
            <div className="pricing-grid">
              <div className="price-card">
                <h3>{PLUS_PRODUCTS.monthly.label}</h3>
                <div className="price">{PLUS_PRODUCTS.monthly.priceLabel}</div>
                <p className="meta">Flexible — cancel anytime in billing.</p>
                <button
                  className="btn secondary"
                  type="button"
                  disabled={loading !== null}
                  onClick={() => void checkout("monthly")}
                >
                  {loading === "monthly" ? "Starting…" : "Go monthly"}
                </button>
              </div>
              <div className="price-card featured">
                <h3>{PLUS_PRODUCTS.yearly.label}</h3>
                <div className="price">{PLUS_PRODUCTS.yearly.priceLabel}</div>
                <div className="savings">{PLUS_PRODUCTS.yearly.savingsLabel}</div>
                <p className="meta">Best value if you&apos;re in for the long slow burn.</p>
                <button
                  className="btn"
                  type="button"
                  disabled={loading !== null}
                  onClick={() => void checkout("yearly")}
                >
                  {loading === "yearly" ? "Starting…" : "Go yearly"}
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </main>
    </>
  );
}
