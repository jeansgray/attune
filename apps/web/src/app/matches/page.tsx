"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SiteNav } from "@/components/AppNav";
import { api, getToken } from "@/lib/api";

type MatchRow = {
  id: string;
  otherUser: {
    id: string;
    profile: { displayName: string; photoUrls: string[]; socialBattery: string } | null;
  };
  lastMessage: { body: string; createdAt: string } | null;
};

function Avatar({ name, url }: { name: string; url?: string }) {
  if (url) {
    return <img className="avatar" src={url} alt="" />;
  }
  return (
    <div className="avatar placeholder" aria-hidden>
      {(name || "?").slice(0, 1).toUpperCase()}
    </div>
  );
}

export default function MatchesPage() {
  const router = useRouter();
  const [matches, setMatches] = useState<MatchRow[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    api<MatchRow[]>("/matches")
      .then(setMatches)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed"))
      .finally(() => setLoading(false));
  }, [router]);

  return (
    <>
      <SiteNav authed />
      <main className="container" style={{ paddingBottom: "3rem" }}>
        <div className="page-head">
          <div>
            <h1>Matches</h1>
            <p className="meta">Mutual likes — chat when your batteries allow.</p>
          </div>
        </div>
        {error ? <p className="error">{error}</p> : null}
        {loading ? <p className="loading-pulse">Loading matches…</p> : null}
        {!loading ? (
          <div className="matches-list">
            {matches.map((m) => {
              const name = m.otherUser.profile?.displayName ?? "Match";
              const photo = m.otherUser.profile?.photoUrls?.[0];
              return (
                <Link className="match-row" key={m.id} href={`/matches/${m.id}`}>
                  <Avatar name={name} url={photo} />
                  <div className="match-row-body">
                    <strong>{name}</strong>
                    <div className="meta">
                      battery {m.otherUser.profile?.socialBattery ?? "unknown"}
                      {m.lastMessage ? ` · ${m.lastMessage.body}` : " · Say hello"}
                    </div>
                  </div>
                </Link>
              );
            })}
            {matches.length === 0 ? (
              <div className="empty-state">
                <h2>No matches yet</h2>
                <p>Like a few prompts in Discover — mutual likes land here.</p>
                <div className="hero-cta">
                  <Link className="btn" href="/discover">
                    Go to Discover
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </main>
    </>
  );
}
