import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Handshake, ListFilter, LockKeyhole, Wallet } from "lucide-react";
import type { ReactNode } from "react";
import { RoundBot } from "@/components/marketing/RoundBot";
import { Button } from "@/components/ui/button";
import { InfluencerMark } from "@/components/alfred/InfluencerMark";

type Role = "creator" | "brand";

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
    icon: <RoundBot className="h-7 w-7 text-home-electric" strokeWidth={1.8} />,
    title: "Start free + 50 AI credits",
    copy: "Price deals, summarize briefs and draft replies with monthly credits.",
  },
  {
    icon: <LockKeyhole className="h-7 w-7 text-home-forest" strokeWidth={1.8} />,
    title: "Escrow-protected deals",
    copy: "Funds are secured before work begins, protecting creator payouts.",
  },
  {
    icon: <Handshake className="h-7 w-7 text-home-blue" strokeWidth={1.8} />,
    title: "Direct briefs & offers",
    copy: "Agree scope, deliverables and usage rights in one place.",
  },
  {
    icon: <BadgeCheck className="h-7 w-7 text-home-coral" strokeWidth={1.8} />,
    title: "Milestone approvals",
    copy: "Inspect drafts, approve milestones and keep a verified record.",
  },
  {
    icon: <ListFilter className="h-7 w-7 text-home-plum" strokeWidth={1.8} />,
    title: "Standing rules & automation",
    copy: "Filter low budgets and flag off-niche briefs automatically.",
  },
  {
    icon: <Wallet className="h-7 w-7 text-home-forest" strokeWidth={1.8} />,
    title: "Wallet & My Office · coming soon",
    copy: "Multi-currency payouts, spend insights and team payroll soon.",
  },
];

function PreAuth() {
  const { role } = Route.useSearch();
  const navigate = useNavigate();

  return (
    <div className="h-[100dvh] min-h-[100dvh] overflow-hidden bg-home-sand text-home-ink">
      <div className="mx-auto flex h-full w-full max-w-[640px] flex-col bg-background">
        <header className="flex shrink-0 items-center justify-between border-b border-border px-6 py-4">
          <Link to="/" aria-label="INFLUENCER home" className="flex items-center gap-2 text-sm font-extrabold">
            INFLUENCER <InfluencerMark className="h-5 w-5 text-primary" />
          </Link>
          <span className="text-xs font-bold uppercase text-muted-foreground">Before you begin</span>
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