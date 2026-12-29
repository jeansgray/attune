"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SiteNav } from "@/components/AppNav";
import { api, getToken } from "@/lib/api";

type IncomingResponse = {
  locked: boolean;
  count: number;
  message?: string;
  likes: Array<{
    id: string;
    comment: string | null;
    fromUser: { profile: { displayName: string; photoUrls: string[] } | null };
  }>;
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

export default function LikesPage() {
  const router = useRouter();
  const [data, setData] = useState<IncomingResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    api<IncomingResponse>("/likes/incoming")
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed"))
      .finally(() => setLoading(false));
  }, [router]);

  return (
    <>
      <SiteNav authed />
      <main className="container" style={{ paddingBottom: "3rem" }}>
        <div className="page-head">
          <div>
            <h1>Introduction requests</h1>
            <p className="meta">People who already want to connect.</p>
          </div>
        </div>
        {error ? <p className="error">{error}</p> : null}
        {loading ? <p className="loading-pulse">Loading likes…</p> : null}

        {!loading && data?.locked ? (
          <div className="panel upsell-lock">
            <p className="count">{data.count}</p>
            <p>
              like{data.count === 1 ? "" : "s"} waiting behind Plus
            </p>
            <p className="meta">{data.message}</p>
            <Link className="btn" href="/plus">
              Unlock with Attune Plus
            </Link>
          </div>
        ) : null}

        {!loading && data && !data.locked ? (
          <div className="matches-list">
            {data.likes.map((like) => {
              const name = like.fromUser.profile?.displayName ?? "Someone";
              const photo = like.fromUser.profile?.photoUrls?.[0];
              return (
                <div className="match-row" key={like.id}>
                  <Avatar name={name} url={photo} />
                  <div className="match-row-body">
                    <strong>{name}</strong>
                    <div className="meta">{like.comment ?? "Liked your profile"}</div>
                  </div>
                </div>
              );
            })}
            {data.likes.length === 0 ? (
              <div className="empty-state">
                <h2>No likes yet</h2>
                <p>Keep discovering — or refresh your Compatibility DNA so the right people find you.</p>
                <div className="hero-cta">
                  <Link className="btn" href="/discover">
                    Open Discover
                  </Link>
                  <Link className="btn secondary" href="/compatibility">
                    Edit DNA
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
