import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Banknote,
  Briefcase,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Eye,
  FileCheck2,
  FileText,
  Handshake,
  Landmark,
  LockKeyhole,
  Mail,
  MessageSquare,
  ScanFace,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Upload,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";
import { RoundBot } from "@/components/marketing/RoundBot";
import { InfluencerMark } from "@/components/alfred/InfluencerMark";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

type Role = "creator" | "brand";
type FlowStep = "profile" | "identity" | "carousel";
type Slide = {
  title: string;
  copy: string;
  tint: string;
  visual: "brief" | "escrow" | "assistant" | "approval" | "payout";
  bullets: [LucideIcon, string][];
};

export const Route = createFileRoute("/onboarding")({
  validateSearch: (search: Record<string, unknown>): { role?: Role } => {
    const role = search["role"];
    return role === "creator" || role === "brand" ? { role } : {};
  },
  head: () => ({
    meta: [
      { title: "Create your INFLUENCER account" },
      { name: "description", content: "Set up a creator or brand profile and learn how campaigns move from brief to payout." },
      { property: "og:title", content: "Create your INFLUENCER account" },
      { property: "og:description", content: "A short profile, identity checklist and welcome guide for your role." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Onboarding,
});

const platforms = ["TikTok", "Instagram", "YouTube", "X", "Facebook"];

const slides: Slide[] = [
  {
    title: "Set or accept clear briefs",
    copy: "Scope, usage rights and deliverables are agreed before work starts.",
    tint: "bg-home-lilac",
    visual: "brief",
    bullets: [[FileText, "Budget and dates in view"], [ClipboardCheck, "Deliverables listed up front"], [Handshake, "Usage rights agreed together"]],
  },
  {
    title: "Funds secured in escrow",
    copy: "Campaign funds are visible before filming or production begins.",
    tint: "bg-home-lime",
    visual: "escrow",
    bullets: [[LockKeyhole, "Funds are secured first"], [Eye, "Milestone status stays visible"], [BadgeCheck, "Release follows approval"]],
  },
  {
    title: "Your AI Assistant, built in",
    copy: "Price deals, summarize briefs and draft replies with monthly credits.",
    tint: "bg-home-sand",
    visual: "assistant",
    bullets: [[Banknote, "Price a deal"], [FileText, "Summarize a brief"], [MessageSquare, "Draft a reply"]],
  },
  {
    title: "Review and approve in one place",
    copy: "Track drafts, milestones and decisions without losing the record in DMs.",
    tint: "bg-home-blue",
    visual: "approval",
    bullets: [[Eye, "Inspect every draft"], [CheckCircle2, "Approve or request changes"], [FileCheck2, "Keep a verified history"]],
  },
  {
    title: "Fast payouts, with Wallet & Office coming soon",
    copy: "Get paid on approval. Multi-currency Wallet and My Office payroll tools are planned next.",
    tint: "bg-home-coral",
    visual: "payout",
    bullets: [[Wallet, "Payout status after approval"], [Landmark, "Naira and more currencies soon"], [Briefcase, "Team payroll tools coming soon"]],
  },
];

function Onboarding() {
  const { role: requestedRole } = Route.useSearch();
  const [role, setRole] = useState<Role>(requestedRole ?? "creator");
  const [step, setStep] = useState<FlowStep>("profile");
  const [otpOpen, setOtpOpen] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [idFileName, setIdFileName] = useState("");
  const [selfieChecked, setSelfieChecked] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const touchStart = useRef<number | null>(null);
  const navigate = useNavigate();
  const slide = slides[slideIndex];

  if (!slide) return null;

  const roleName = role === "creator" ? "creator" : "brand";
  const finish = () => navigate({ to: role === "creator" ? "/dashboard" : "/brand" });
  const submitProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOtpOpen(true);
  };
  const verifyAndContinue = () => {
    setOtpOpen(false);
    setStep("identity");
  };
  const togglePlatform = (platform: string) => {
    setSelectedPlatforms((current) => current.includes(platform)
      ? current.filter((entry) => entry !== platform)
      : [...current, platform]);
  };
  const updateOtp = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    setOtp((current) => current.map((entry, position) => position === index ? digit : entry));
    if (digit) otpRefs.current[index + 1]?.focus();
  };
  const handleOtpKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !otp[index]) otpRefs.current[index - 1]?.focus();
  };
  const showWelcome = () => setStep("carousel");
  const moveSlide = (direction: number) => {
    setSlideIndex((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <div className="flex h-[100dvh] min-h-[100dvh] flex-col overflow-hidden bg-home-sand text-home-ink">
      <header className="shrink-0 border-b border-border bg-background px-5 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3">
        <div className="mx-auto flex max-w-[680px] items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {step !== "carousel" && (
              <Button
                variant="ghost"
                size="icon"
                aria-label={step === "profile" ? "Back to role selection" : "Back to profile"}
                onClick={() => step === "profile"
                  ? navigate({ to: "/welcome", search: { role } })
                  : setStep("profile")}
                className="h-10 w-10 shrink-0 rounded-full"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
            )}
            <Link to="/" aria-label="INFLUENCER home" className="flex items-center gap-2 text-sm font-extrabold">
              INFLUENCER <InfluencerMark className="h-5 w-5 text-primary" />
            </Link>
          </div>
          {step === "carousel" ? (
            <div className="flex shrink-0 items-center gap-1.5" aria-label={`Card ${slideIndex + 1} of ${slides.length}`}>
              {slides.map((item, index) => (
                <Button
                  key={item.title}
                  type="button"
                  variant="ghost"
                  aria-label={`Go to card ${index + 1}`}
                  aria-current={slideIndex === index ? "step" : undefined}
                  onClick={() => setSlideIndex(index)}
                  className={`h-3 min-w-0 w-3 rounded-full p-0 ${slideIndex === index ? "bg-home-electric hover:bg-home-electric" : "bg-border hover:bg-muted-foreground/50"}`}
                />
              ))}
              <span className="ml-1 text-xs font-bold text-muted-foreground">{slideIndex + 1} / {slides.length}</span>
            </div>
          ) : (
            <span className="shrink-0 text-xs font-bold uppercase text-muted-foreground">
              {step === "profile" ? "Step 1 of 2" : "Step 2 of 2"}
            </span>
          )}
        </div>
        {step !== "carousel" && (
          <div className="mx-auto mt-3 h-1 max-w-[680px] overflow-hidden rounded-full bg-muted">
            <div className={`h-full rounded-full bg-primary transition-[width] ${step === "profile" ? "w-1/2" : "w-full"}`} />
          </div>
        )}
      </header>

      <main
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
        onTouchStart={(event) => { touchStart.current = event.changedTouches[0]?.clientX ?? null; }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          const end = event.changedTouches[0]?.clientX;
          if (step === "carousel" && start !== null && end !== undefined && Math.abs(start - end) > 48) {
            moveSlide(start > end ? 1 : -1);
          }
          touchStart.current = null;
        }}
      >
        <div className="mx-auto w-full max-w-[680px] px-5 pt-6 pb-8 sm:px-8">
          {step === "profile" && (
            <>
              <p className="text-xs font-extrabold uppercase text-home-electric">{roleName} account · profile & contact</p>
              <h1 className="mt-3 text-3xl leading-tight font-extrabold">Let’s set up your {roleName} profile.</h1>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">A few details help the right people recognize you and your work.</p>

              <form id="profile-form" noValidate onSubmit={submitProfile} className="mt-6 space-y-4">
                {role === "creator" ? (
                  <>
                    <TextField label="Full name" placeholder="Your full name" />
                    <TextField label="Handle" placeholder="@yourhandle" />
                    <fieldset>
                      <legend className="mb-2 text-sm font-bold">Social channels</legend>
                      <div className="flex flex-wrap gap-2">
                        {platforms.map((platform) => (
                          <Button
                            key={platform}
                            type="button"
                            variant={selectedPlatforms.includes(platform) ? "default" : "outline"}
                            aria-pressed={selectedPlatforms.includes(platform)}
                            onClick={() => togglePlatform(platform)}
                            className="h-10 rounded-full px-4 text-sm"
                          >
                            {platform}
                          </Button>
                        ))}
                      </div>
                    </fieldset>
                    <label className="block">
                      <span className="mb-1.5 block text-sm font-bold">Short bio</span>
                      <textarea rows={3} placeholder="What do you create?" className="w-full resize-y rounded-2xl border border-input bg-background px-4 py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                    </label>
                    <TextField label="Email" type="email" placeholder="you@example.com" />
                    <TextField label="Phone" type="tel" placeholder="+234 800 000 0000" />
                  </>
                ) : (
                  <>
                    <TextField label="Brand name" placeholder="Your brand" />
                    <TextField label="Your name and role" placeholder="Name · Marketing lead" />
                    <TextField label="Website or socials" placeholder="Website or profile links" />
                    <TextField label="Email" type="email" placeholder="you@company.com" />
                    <TextField label="Phone" type="tel" placeholder="+234 800 000 0000" />
                  </>
                )}
              </form>
            </>
          )}

          {step === "identity" && (
            <>
              <p className="text-xs font-extrabold uppercase text-home-electric">{roleName} account · identity & payout</p>
              <h1 className="mt-3 text-3xl leading-tight font-extrabold">A quick verification checklist.</h1>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">This prototype lets you continue without uploading documents or completing a selfie check.</p>

              <section className="mt-6 rounded-3xl border border-border bg-card p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-home-blue"><BadgeCheck className="h-6 w-6" strokeWidth={1.9} /></span>
                  <div>
                    <h2 className="text-lg font-extrabold">Government ID verification</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Choose an ID type and add a file when you’re ready.</p>
                  </div>
                </div>
                <label className="mt-5 block">
                  <span className="mb-1.5 block text-sm font-bold">ID type</span>
                  <select defaultValue="" className="h-12 w-full rounded-2xl border border-input bg-background px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    <option value="" disabled>Select an ID type</option>
                    <option>National ID (NIN)</option>
                    <option>International passport</option>
                    <option>Driver’s licence</option>
                  </select>
                </label>
                <label className="mt-3 flex min-h-20 cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-border bg-muted/50 px-4 py-3">
                  <input type="file" accept="image/*,.pdf" onChange={(event) => setIdFileName(event.currentTarget.files?.[0]?.name ?? "")} className="sr-only" />
                  <Upload className="h-5 w-5 shrink-0 text-home-blue" strokeWidth={1.9} />
                  <span className="min-w-0">
                    <span className="block text-sm font-bold">{idFileName || "Add an ID image or document"}</span>
                    <span className="block text-xs text-muted-foreground">Optional for this demo</span>
                  </span>
                </label>
              </section>

              <section className="mt-4 rounded-3xl border border-border bg-card p-5">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-home-coral"><ScanFace className="h-6 w-6" strokeWidth={1.9} /></span>
                  <div>
                    <h2 className="text-lg font-extrabold">Quick selfie check</h2>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">A simulated camera frame confirms the step visually.</p>
                  </div>
                </div>
                <div className="mt-4 grid min-h-36 place-items-center rounded-2xl border-2 border-dashed border-home-coral/50 bg-home-coral/10 p-4 text-center">
                  {selfieChecked ? <CheckCircle2 className="h-10 w-10 text-home-forest" strokeWidth={1.8} /> : <Camera className="h-10 w-10 text-home-coral" strokeWidth={1.7} />}
                  <p className="mt-2 text-sm font-bold">{selfieChecked ? "Simulated check complete" : "Position your face in the frame"}</p>
                  <Button type="button" variant="outline" onClick={() => setSelfieChecked(true)} className="mt-2 h-9 rounded-full px-4 text-sm">
                    {selfieChecked ? "Checked" : "Start camera check"}
                  </Button>
                </div>
              </section>

              <div className="mt-4 flex gap-3 rounded-2xl bg-home-lime/60 p-4 text-sm leading-relaxed">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.9} />
                <p>Identity checks unlock escrow payouts for creators and brand funding for teams.</p>
              </div>
            </>
          )}

          {step === "carousel" && (
            <section aria-roledescription="carousel" aria-label="Welcome guide" aria-live="polite">
              <CarouselArtwork visual={slide.visual} />
              <div className="mt-6">
                <p className="text-xs font-extrabold uppercase text-home-electric">{role === "creator" ? "Your creator workflow" : "Your brand workflow"} · {slideIndex + 1} of {slides.length}</p>
                <h1 className="mt-2 text-3xl leading-tight font-extrabold">{slide.title}</h1>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">{slide.copy}</p>
                <ul className="mt-5 space-y-3">
                  {slide.bullets.map(([Icon, text]) => (
                    <li key={text} className="flex items-center gap-3 text-sm font-semibold">
                      <Icon className="h-5 w-5 shrink-0 text-home-electric" strokeWidth={1.9} />
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="shrink-0 border-t border-border bg-background px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-[680px] items-center gap-3">
          {step === "profile" && (
            <Button type="submit" form="profile-form" className="h-14 w-full rounded-full text-base font-extrabold">
              Continue <ArrowRight className="h-5 w-5" strokeWidth={2.8} />
            </Button>
          )}
          {step === "identity" && (
            <Button onClick={showWelcome} className="h-14 w-full rounded-full text-base font-extrabold">
              Complete Sign-Up <ArrowRight className="h-5 w-5" strokeWidth={2.8} />
            </Button>
          )}
          {step === "carousel" && (
            <>
              <Button variant="ghost" onClick={finish} className="h-12 shrink-0 rounded-full px-4 text-sm font-bold text-muted-foreground">
                Skip
              </Button>
              <Button onClick={() => slideIndex === slides.length - 1 ? finish() : moveSlide(1)} className="h-14 flex-1 rounded-full text-base font-extrabold">
                {slideIndex === slides.length - 1 ? "Get started" : "Next"}
                {slideIndex === slides.length - 1 ? <Check className="h-5 w-5" strokeWidth={3} /> : <ChevronRight className="h-5 w-5" strokeWidth={2.8} />}
              </Button>
            </>
          )}
        </div>
      </footer>

      <Dialog open={otpOpen} onOpenChange={setOtpOpen}>
        <DialogContent className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl border-0 p-0">
          <div className="flex items-start justify-between gap-4 bg-home-sky px-5 pt-5 pb-4 text-home-ink">
            <div className="flex items-start gap-3">
              <span className="mt-0.5"><Smartphone className="h-6 w-6" strokeWidth={1.8} /></span>
              <div>
                <DialogTitle className="text-xl font-extrabold">Verify your phone</DialogTitle>
                <DialogDescription className="mt-1 text-sm text-home-ink/70">Enter the six-digit code sent by SMS.</DialogDescription>
              </div>
            </div>
            <Button type="button" variant="ghost" size="icon" aria-label="Close verification" onClick={() => setOtpOpen(false)} className="h-9 w-9 shrink-0 rounded-full">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-5 px-5 py-5">
            <div className="flex justify-between gap-2" aria-label="Six digit SMS code">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => { otpRefs.current[index] = element; }}
                  type="tel"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  aria-label={`Code digit ${index + 1}`}
                  maxLength={1}
                  value={digit}
                  onChange={(event) => updateOtp(index, event.currentTarget.value)}
                  onKeyDown={(event) => handleOtpKeyDown(index, event)}
                  className="h-12 min-w-0 flex-1 rounded-xl border border-input bg-background text-center text-base font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              ))}
            </div>
            <p className="rounded-2xl bg-muted px-4 py-3 text-sm leading-relaxed text-foreground">
              We’ve also sent a confirmation link to your email—check your inbox to verify.
            </p>
            <Button onClick={verifyAndContinue} className="h-14 w-full rounded-full text-base font-extrabold">
              Verify &amp; Continue <ArrowRight className="h-5 w-5" strokeWidth={2.8} />
            </Button>
            <p className="text-center text-xs text-muted-foreground">Demo flow: you can continue without entering a code.</p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function TextField({ label, type = "text", placeholder }: { label: string; type?: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-bold">{label}</span>
      <input type={type} placeholder={placeholder} className="h-12 w-full rounded-2xl border border-input bg-background px-4 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring" />
    </label>
  );
}

function CarouselArtwork({ visual }: { visual: Slide["visual"] }) {
  if (visual === "brief") {
    return (
      <div className="flex h-[250px] flex-col justify-between rounded-3xl bg-home-lilac p-5 text-home-ink">
        <div className="flex items-center justify-between"><span className="text-xs font-extrabold uppercase">New campaign brief</span><BadgeCheck className="h-6 w-6" /></div>
        <div className="rounded-2xl bg-background p-4 shadow-card">
          <div className="flex items-center justify-between"><span className="font-extrabold">Autumn Athlete</span><span className="rounded-full bg-home-lime px-3 py-1 text-xs font-bold">Ready</span></div>
          <p className="mt-3 text-sm text-muted-foreground">Reel · 2 Stories · 30-day usage</p>
          <div className="mt-4 h-2 rounded-full bg-muted"><div className="h-2 w-2/3 rounded-full bg-home-electric" /></div>
        </div>
        <div className="flex items-center gap-2 text-sm font-bold"><FileCheck2 className="h-5 w-5" /> Scope is clear before you accept</div>
      </div>
    );
  }
  if (visual === "escrow") {
    return (
      <div className="flex h-[250px] flex-col justify-between rounded-3xl bg-home-lime p-5 text-home-ink">
        <div className="flex items-center justify-between"><span className="text-xs font-extrabold uppercase">Campaign funds</span><LockKeyhole className="h-6 w-6" /></div>
        <div><p className="text-5xl font-extrabold">$4,250</p><p className="mt-1 font-bold">Secured in escrow</p></div>
        <div className="flex items-center gap-2">
          {["Funded", "In progress", "Approved"].map((label, index) => <span key={label} className="flex min-w-0 flex-1 items-center gap-1.5 text-[0.68rem] font-bold"><span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${index === 0 ? "bg-home-forest text-primary-foreground" : "border border-home-ink/30"}`}>{index === 0 && <Check className="h-3 w-3" />}</span>{label}</span>)}
        </div>
      </div>
    );
  }
  if (visual === "assistant") {
    return (
      <div className="flex h-[250px] flex-col justify-between rounded-3xl bg-home-sand p-5 text-home-ink">
        <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-home-lilac"><RoundBot className="h-8 w-8 text-home-plum" strokeWidth={1.8} /></span><div><p className="font-extrabold">AI Assistant</p><p className="text-xs text-muted-foreground">50 credits included monthly</p></div></div>
        <div className="rounded-2xl bg-background p-4 shadow-card"><p className="text-xs font-bold uppercase text-muted-foreground">Try asking</p><p className="mt-2 text-lg font-bold">Is this offer fair for my audience?</p></div>
        <div className="flex flex-wrap gap-2"><span className="rounded-full bg-home-sky px-3 py-1.5 text-xs font-bold">Price a deal</span><span className="rounded-full bg-home-pink px-3 py-1.5 text-xs font-bold">Summarize a brief</span></div>
      </div>
    );
  }
  if (visual === "approval") {
    return (
      <div className="flex h-[250px] flex-col justify-between rounded-3xl bg-home-blue p-5 text-primary-foreground">
        <div className="flex items-center justify-between"><span className="text-xs font-extrabold uppercase">Draft ready to review</span><Eye className="h-6 w-6" /></div>
        <div className="rounded-2xl bg-background p-4 text-home-ink shadow-card"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-home-sky"><FileText className="h-5 w-5" /></span><div><p className="font-extrabold">Summer routine · Reel</p><p className="text-xs text-muted-foreground">Milestone 2 of 4</p></div></div><div className="mt-4 flex gap-2"><span className="flex-1 rounded-full bg-home-forest px-3 py-2 text-center text-xs font-bold text-primary-foreground">Approve</span><span className="flex-1 rounded-full bg-muted px-3 py-2 text-center text-xs font-bold">Inspect</span></div></div>
        <p className="flex items-center gap-2 text-sm font-bold"><ClipboardCheck className="h-5 w-5" /> Decisions stay on the campaign record</p>
      </div>
    );
  }
  return (
    <div className="flex h-[250px] flex-col justify-between rounded-3xl bg-home-coral p-5 text-home-ink">
      <div className="flex items-center justify-between"><span className="text-xs font-extrabold uppercase">Payment released</span><CheckCircle2 className="h-6 w-6" /></div>
      <div className="rounded-2xl bg-background p-4 shadow-card"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-home-lime"><Wallet className="h-6 w-6" /></span><div><p className="text-2xl font-extrabold">$4,250</p><p className="text-xs text-muted-foreground">Milestone approved</p></div></div></div>
      <div className="flex items-center justify-between rounded-xl bg-home-ink px-4 py-3 text-primary-foreground"><span className="flex items-center gap-2 text-sm font-bold"><Building2 className="h-5 w-5" /> Wallet & My Office</span><span className="text-xs font-bold text-home-lime">Coming soon</span></div>
    </div>
  );
}