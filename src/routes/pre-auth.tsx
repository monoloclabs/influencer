import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { RoundBot } from "@/components/marketing/RoundBot";
import { Button } from "@/components/ui/button";
import { InfluencerMark } from "@/components/alfred/InfluencerMark";

type Role = "creator" | "brand";
type StickerKind = "assistant" | "escrow" | "briefs" | "approval" | "rules" | "wallet";

export const Route = createFileRoute("/pre-auth")({
  validateSearch: (search: Record<string, unknown>): { role?: Role } => {
    const role = search["role"];
    return role === "creator" || role === "brand" ? { role } : {};
  },
  head: () => ({
    meta: [
      { title: "INFLUENCER, one commercial workflow" },
      { name: "description", content: "Explore the creator and brand workflow from a clear brief to verified payout." },
      { property: "og:title", content: "One commercial workflow for creators and brands" },
      { property: "og:description", content: "Offers, escrow, approvals and payouts in one place." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PreAuth,
});

const featureRows: { icon: ReactNode; title: string; copy: string }[] = [
  {
    icon: <FeatureSticker kind="assistant" />,
    title: "Start free + 50 AI credits",
    copy: "Price deals, summarize briefs and draft replies with monthly credits.",
  },
  {
    icon: <FeatureSticker kind="escrow" />,
    title: "Escrow-protected deals",
    copy: "Funds are secured before work begins, protecting creator payouts.",
  },
  {
    icon: <FeatureSticker kind="briefs" />,
    title: "Direct briefs & offers",
    copy: "Agree scope, deliverables and usage rights in one place.",
  },
  {
    icon: <FeatureSticker kind="approval" />,
    title: "Milestone approvals",
    copy: "Inspect drafts, approve milestones and keep a verified record.",
  },
  {
    icon: <FeatureSticker kind="rules" />,
    title: "Standing rules & automation",
    copy: "Filter low budgets and flag off-niche briefs automatically.",
  },
  {
    icon: <FeatureSticker kind="wallet" />,
    title: "Wallet & My Office · coming soon",
    copy: "Multi-currency payouts, spend insights and team payroll soon.",
  },
];

function FeatureSticker({ kind }: { kind: StickerKind }) {
  const common = { "aria-hidden": true as const, viewBox: "0 0 48 48", className: "h-9 w-9 shrink-0" };

  if (kind === "assistant") return (
    <svg {...common}>
      <path d="M24 6.5c-9 0-15.5 6-15.5 16S15.1 39 24 39s15.5-6 15.5-16S33 6.5 24 6.5Z" className="fill-home-lilac" />
      <path d="M18.5 20.5a2.5 3.2 0 1 0 0 .1m11-0.1a2.5 3.2 0 1 0 0 .1" className="fill-home-plum" />
      <path d="M18.5 29c3.2 3 7.8 3 11 0" fill="none" stroke="currentColor" className="text-home-plum" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
  if (kind === "escrow") return (
    <svg {...common}>
      <path d="M14 20v-4.5a10 10 0 0 1 20 0V20" fill="none" stroke="currentColor" className="text-home-plum" strokeWidth="4.5" strokeLinecap="round" />
      <rect x="10" y="18" width="28" height="24" rx="7" className="fill-home-yellow" />
      <circle cx="24" cy="29" r="3" className="fill-home-plum" />
      <path d="M24 32v4" stroke="currentColor" className="text-home-plum" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
  if (kind === "briefs") return (
    <svg {...common}>
      <path d="M12 7h17l8 8v22a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4Z" className="fill-home-coral" />
      <path d="M29 7v9h8" className="fill-home-plum" />
      <path d="M18 24h12M18 30h12" fill="none" stroke="currentColor" className="text-home-plum" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
  if (kind === "approval") return (
    <svg {...common}>
      <path d="M21 39h14c2.5 0 4-1.5 4-4V23c0-2-1.5-3.5-3.5-3.5h-8l1-6.5c.4-2.6-1.6-4.2-3.3-3.2-1.5 1-2.2 4.8-3.7 7.3L17 23v12c0 2.2 1.7 4 4 4Z" className="fill-home-pink" />
      <path d="M10 22h7v17h-7a2 2 0 0 1-2-2V24a2 2 0 0 1 2-2Z" className="fill-home-plum" />
      <path d="m25 27 3 3 6-7" fill="none" stroke="currentColor" className="text-home-plum" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (kind === "rules") return (
    <svg {...common}>
      <rect x="7" y="10" width="34" height="11" rx="5.5" className="fill-home-coral" />
      <rect x="7" y="27" width="34" height="11" rx="5.5" className="fill-home-lilac" />
      <circle cx="32" cy="15.5" r="4" className="fill-home-plum" />
      <circle cx="17" cy="32.5" r="4" className="fill-home-plum" />
    </svg>
  );
  return (
    <svg {...common}>
      <rect x="7" y="15" width="34" height="26" rx="7" className="fill-home-pink" />
      <path d="M7 22h34v7H7z" className="fill-home-plum" />
      <rect x="29" y="25" width="9" height="7" rx="3.5" className="fill-home-yellow" />
      <path d="M14 15v-3a7 7 0 0 1 14 0v3" fill="none" stroke="currentColor" className="text-home-plum" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function PreAuth() {
  const { role } = Route.useSearch();
  const navigate = useNavigate();

  return (
    <div className="h-[100dvh] min-h-[100dvh] overflow-hidden bg-home-sand text-home-ink">
      <div className="mx-auto flex h-full w-full max-w-[640px] flex-col bg-background">
        <header className="flex shrink-0 items-center justify-end border-b border-border px-6 py-3">
          <Link to="/" aria-label="INFLUENCER home" className="grid h-8 w-8 place-items-center">
            <InfluencerMark className="h-5 w-5 text-primary" />
          </Link>
        </header>

        <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 pt-7 pb-5">
          <p className="text-xs font-extrabold uppercase text-home-electric">One place for both sides</p>
          <h1 className="mt-3 max-w-xl text-[2.4rem] leading-[1.02] font-extrabold">
            One commercial workflow for creators and brands.
          </h1>
          <p className="mt-3 text-sm font-medium text-muted-foreground">Briefs, work and payouts—together.</p>

          <div className="mt-6 divide-y divide-border border-y border-border">
            {featureRows.map((row) => (
              <article key={row.title} className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-center gap-4 py-4">
                <span className="flex items-center justify-center">{row.icon}</span>
                <div className="min-w-0">
                  <h2 className="text-[0.94rem] leading-snug font-extrabold">{row.title}</h2>
                  <p className="mt-1 text-[0.8125rem] leading-snug text-muted-foreground">{row.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </main>

        <footer className="shrink-0 border-t border-border bg-background px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Button
            onClick={() => navigate({ to: "/welcome", search: role ? { role } : {} })}
            className="h-14 w-full rounded-full text-base font-extrabold"
          >
            Continue <ArrowRight className="h-5 w-5" strokeWidth={2.8} />
          </Button>
        </footer>
      </div>
    </div>
  );
}