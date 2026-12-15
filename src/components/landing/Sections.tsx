import {
  Bell,
  ShieldCheck,
  Building2,
  Layers3,
  FileSignature,
  BadgeCheck,
  Clock3,
  LifeBuoy,
  ArrowRight,
} from "lucide-react";
import { Logo, SectionHeading, BentoCard } from "./primitives";
import {
  CARRIERS_A_PLUS_PLUS,
  CARRIERS_A_PLUS,
  CARRIERS_A,
  CARRIERS_A_MINUS,
  CARRIERS_B_PLUS_PLUS,
  CARRIERS_B_PLUS,
  CARRIERS_B,
  CARRIERS_B_MINUS,
  CONTRACT_ITEMS,
} from "./data";
import { Link } from "@tanstack/react-router";

/* ---------- Announce bar ---------- */
export function AnnounceBar() {
  return (
    <div className="bg-navy text-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-[12px] sm:text-[13px]">
        <Bell className="size-3.5 shrink-0 text-gold" aria-hidden />
        <span className="font-medium tracking-tight">
          Clear Spring Life · 6.00% · 5-year fixed annuity · A- rated · approved in Florida
        </span>
      </div>
    </div>
  );
}

/* ---------- Header ---------- */
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a href="/" className="flex items-center gap-2.5">
          <Logo />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[15px] font-bold tracking-tight text-foreground">
              Fairlane Financial
            </span>
            <span className="text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Corporation · Est. 1955
            </span>
          </span>
        </a>
        <Link
          to="/"
          hash="alert-form"
          className="inline-flex items-center gap-1.5 rounded-full bg-navy px-3.5 py-2 text-[13px] font-semibold text-cream transition-colors hover:bg-navy-deep sm:px-5"
        >
          <Bell className="size-3.5" aria-hidden />
          Get rate alerts
        </Link>
      </div>
    </header>
  );
}

/* ---------- Hero ---------- */
export function Hero({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-border/60 bg-surface">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 size-[480px] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--color-gold) 40%, transparent), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="lg:pt-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold-soft/60 px-3 py-1 text-[12px] font-semibold text-navy">
              <BadgeCheck className="size-3.5 text-gold" aria-hidden />
              For licensed insurance professionals
            </span>
            <h1 className="mt-5 font-display text-[34px] font-extrabold leading-[1.05] tracking-tight text-navy-deep sm:text-5xl lg:text-[56px]">
              Every time a carrier
              <br className="hidden sm:block" />
              <span className="text-navy"> changes a rate,</span>
              <br className="hidden sm:block" />{" "}
              <span className="relative inline-block">
                <span className="relative z-10 text-gold">you know.</span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-1 -z-0 h-3 w-full rounded-sm bg-gold/25"
                />
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-muted-foreground sm:text-lg">
              Fairlane Financial Corporation sends a rate alert the day one of its{" "}
              <strong className="font-semibold text-foreground">27 carriers</strong> moves — so your
              annuity clients never sit on yesterday's number. Contracted agents get them the day it
              happens.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium text-foreground">
              <li className="inline-flex items-center gap-2">
                <CheckDot /> No share of your commission
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckDot /> Won't disturb your other contracts
              </li>
              <li className="inline-flex items-center gap-2">
                <CheckDot /> Same-hour and same-day service
              </li>
            </ul>
            <div className="mt-7 flex items-center gap-3">
              <a
                href="#alert-form"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-navy-deep"
              >
                Start my rate alerts
                <ArrowRight className="size-4" aria-hidden />
              </a>
              <span className="text-[14px] text-muted-foreground">
                Takes about a minute. No cost.
              </span>
            </div>
            <div className="mt-8 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
            <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
              Fairlane Financial Corporation is an annuity marketing organization in Plantation,
              Florida — chartered in 1955, now in its third generation of family ownership, and not
              owned by any insurance carrier.
            </p>
          </div>
          <div id="alert-form" className="relative lg:pt-2">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckDot() {
  return (
    <span className="grid size-4 shrink-0 place-items-center rounded-full bg-gold/20 text-gold">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        className="size-2.5"
        aria-hidden
      >
        <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/* ---------- Rate feature ---------- */
export function RateFeature() {
  return (
    <section className="border-b border-border/60 bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-center gap-8 sm:grid-cols-[0.9fr_1.1fr] sm:gap-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-[12px] font-semibold text-gold">
              <Layers3 className="size-3.5" aria-hidden />
              Featured rate
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight text-cream sm:text-4xl">
              Clear Spring Life
              <br />
              <span className="text-gold">6.00%</span> — 5-year fixed annuity
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-cream/75">
              A- rated by AM Best. Approved in Florida. This is the kind of move Fairlane flags the
              day it happens — not the week after.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
            <RateStat label="Rate" value="6.00%" />
            <RateStat label="Term" value="5 yr" />
            <RateStat label="AM Best" value="A−" />
          </div>
        </div>
      </div>
    </section>
  );
}

function RateStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-navy-deep p-5 text-center sm:p-7">
      <div className="font-display text-2xl font-extrabold text-gold sm:text-4xl">{value}</div>
      <div className="mt-1.5 text-[11px] uppercase tracking-[0.12em] text-cream/60">{label}</div>
    </div>
  );
}

/* ---------- Benefits bento ---------- */
export function BenefitsGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <SectionHeading
        center
        noWrapSub
        kicker="Why agents contract with Fairlane"
        title="Distribution, not competition"
        sub="Carriers pay Fairlane for distribution. That leaves your commission exactly where it belongs — with you."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <BentoCard
          icon={Bell}
          tone="navy"
          className="sm:col-span-2 lg:col-span-2"
          title="Same-day rate alerts"
          body="Fairlane sends an alert every time one of its 27 carriers changes a rate. Contracted agents get them the day it happens — not a digest, not a digest of a digest."
        />
        <BentoCard
          icon={BadgeCheck}
          title="27 carriers"
          body="MassMutual Ascend to Talcott, all under one contracting roof."
        />
        <BentoCard
          icon={ShieldCheck}
          title="Zero commission share"
          body="Carriers pay Fairlane for distribution. You contract with and are paid directly by each carrier — Fairlane takes no share of your commission."
        />
        <BentoCard
          icon={Building2}
          tone="gold"
          className="sm:col-span-2 lg:col-span-2"
          title="Independent — and has been since 1955"
          body="Fairlane Financial Corporation is an annuity marketing organization in Plantation, Florida, now in its third generation of family ownership. It is not owned by any insurance carrier."
        />
      </div>
    </section>
  );
}

/* ---------- Keep your contracts band ---------- */
export function KeepYourContracts() {
  return (
    <section className="border-b border-border/60 bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/5 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.12em] text-gold">
              No switching required
            </span>
            <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-cream sm:text-5xl lg:text-[52px]">
              You keep every contract you already have.
            </h2>
          </div>
          <div className="lg:py-2">
            <p className="max-w-md text-[16px] leading-relaxed text-cream/75">
              Nothing moves and nothing gets replaced. Whoever you're contracted through today stays
              exactly as it is — Fairlane adds carriers, it doesn't take any away.
            </p>
            <div className="mt-7 flex flex-col items-start gap-3">
              <a
                href="#alert-form"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-navy-deep transition-colors hover:brightness-110"
              >
                Start with the rate alerts
                <ArrowRight className="size-4" aria-hidden />
              </a>
              <span className="text-[13px] text-cream/55">
                Name and email. No application, no commitment.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Carrier ratings ---------- */
export function CarrierRatings() {
  return (
    <section className="border-y border-border/60 bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <SectionHeading
          center
          kicker="AM Best financial strength ratings"
          title="Carriers you can actually place"
          sub="The ratings behind the rates Fairlane represents."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <RatingBlock grade="A++" label="Superior" carriers={CARRIERS_A_PLUS_PLUS} tone="top" />
          <RatingBlock grade="A+" label="Superior" carriers={CARRIERS_A_PLUS} />
          <RatingBlock grade="A" label="Excellent" carriers={CARRIERS_A} />
          <RatingBlock grade="A−" label="Excellent" carriers={CARRIERS_A_MINUS} />
          <RatingBlock grade="B++" label="Good" carriers={CARRIERS_B_PLUS_PLUS} />
          <RatingBlock grade="B+" label="Good" carriers={CARRIERS_B_PLUS} />
          <RatingBlock grade="B" label="Fair" carriers={CARRIERS_B} />
          <RatingBlock grade="B−" label="Fair" carriers={CARRIERS_B_MINUS} />
        </div>
        <p className="mt-8 text-[12px] leading-relaxed text-muted-foreground">
          Fairlane's current carrier list. Ratings are AM Best financial strength ratings of the
          issuing carriers, shown for reference and subject to change. Neither Fairlane Financial
          Corporation nor this page is a carrier or underwriter.
        </p>
      </div>
    </section>
  );
}

function RatingBlock({
  grade,
  label,
  carriers,
  tone = "default",
}: {
  grade: string;
  label: string;
  carriers: string[];
  tone?: "default" | "top";
}) {
  return (
    <div
      className={`flex flex-col rounded-2xl border p-6 shadow-none transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0 ${tone === "top" ? "border-gold/40 bg-card hover:border-gold/70" : "border-border bg-card hover:border-gold/40"}`}
    >
      <div className="flex items-baseline gap-3">
        <span
          className={`font-display text-4xl font-extrabold ${tone === "top" ? "text-gold" : "text-navy"}`}
        >
          {grade}
        </span>
        <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          {label}
        </span>
      </div>
      <div className="my-4 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      <ul className="flex flex-col gap-2.5">
        {carriers.map((c) => (
          <li key={c} className="flex items-center gap-2.5 text-[14px] font-medium text-foreground">
            <BadgeCheck className="size-4 shrink-0 text-gold" aria-hidden />
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- How contracting ---------- */
export function HowContracting() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            kicker="Contracting"
            title="Live in days, not weeks"
            sub="Most agents are live within two days to a week. About an hour with carriers on SureLC."
            center
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <StatCard value="2–7" unit="days" label="Typical time to live" />
            <StatCard value="~1" unit="hr" label="With SureLC carriers" />
          </div>
          <div className="mt-6 rounded-2xl border border-border bg-surface p-5">
            <p className="text-[14px] leading-relaxed text-muted-foreground">
              Fairlane takes no share of your commission — you contract with and are paid directly
              by each carrier. And contracting with Fairlane doesn't disturb any contract you
              already hold elsewhere.
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-none transition duration-200 ease-out hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md motion-reduce:hover:translate-y-0 sm:p-7">
          <div className="flex items-center gap-2 text-navy">
            <FileSignature className="size-5 text-gold" aria-hidden />
            <h3 className="font-display text-lg font-bold text-navy-deep">What you'll need</h3>
          </div>
          <ul className="mt-5 flex flex-col gap-3">
            {CONTRACT_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[14px] text-foreground">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    className="size-3"
                    aria-hidden
                  >
                    <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="my-6 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
          <p className="text-[12px] leading-relaxed text-muted-foreground">
            Submit the contracting paperwork, a copy of your license, a voided check, your AML
            training certificate, proof of E&O coverage, and any carrier-specific product training.
            We'll handle the rest.
          </p>
        </div>
      </div>
    </section>
  );
}

function StatCard({ value, unit, label }: { value: string; unit: string; label: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 text-center transition duration-200 ease-out hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md motion-reduce:hover:translate-y-0">
      <div className="font-display text-3xl font-extrabold text-navy">
        {value}
        <span className="ml-1 text-base font-semibold text-muted-foreground">{unit}</span>
      </div>
      <div className="mt-1 text-[12px] text-muted-foreground">{label}</div>
    </div>
  );
}

/* ---------- What we do ---------- */
export function WhatWeDo() {
  return (
    <section className="border-t border-border/60 bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <SectionHeading
          center
          kicker="Beyond alerts"
          title="A desk that actually answers"
          sub="Fairlane runs illustrations, answers product and policy questions, and shepherds a policy from submission through to issue."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <ServiceCard
            icon={Layers3}
            title="Illustrations"
            body="Fairlane runs carrier illustrations for you — no fumbling through portal menus."
          />
          <ServiceCard
            icon={LifeBuoy}
            title="Product & policy support"
            body="Answers to product and policy questions, from the carriers we represent."
          />
          <ServiceCard
            icon={Clock3}
            title="Submission to issue"
            body="We shepherd a policy from submission through to issue — same-hour and same-day service."
          />
        </div>
        <div className="mt-10 flex flex-col items-start gap-5 rounded-2xl bg-navy p-7 text-cream sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div>
            <h3 className="font-display text-xl font-bold text-cream sm:text-2xl">
              Ready for alerts the day they drop?
            </h3>
            <p className="mt-2 text-[14px] text-cream/75">
              Hand over your name and email now. Contract when the time is right — we'll be here.
            </p>
          </div>
          <a
            href="#alert-form"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-bold text-navy-deep transition-colors hover:brightness-110"
          >
            Get rate alerts
            <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  body,
}: {
  icon: typeof Layers3;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 transition duration-200 ease-out hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md motion-reduce:hover:translate-y-0">
      <span className="grid size-11 place-items-center rounded-xl bg-navy/5">
        <Icon className="size-5 text-gold" aria-hidden />
      </span>
      <h3 className="mt-4 font-display text-lg font-bold text-navy-deep">{title}</h3>
      <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}

/* ---------- Footer ---------- */
export function Footer() {
  return (
    <footer className="bg-navy-deep text-cream/80">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5">
              <Logo />
              <span className="font-display text-[15px] font-bold tracking-tight text-cream">
                Fairlane Financial
              </span>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-cream/55">
              An annuity marketing organization in Plantation, Florida. Chartered 1955. Third
              generation of family ownership.
            </p>
          </div>
          <div className="text-[13px] leading-relaxed text-cream/70">
            <p className="font-semibold text-cream">Fairlane Financial Corporation</p>
            <p>annuityagentdesk.com</p>
            <p>1200 S. Pine Is. Rd. #100</p>
            <p>Plantation, FL 33324</p>
            <div className="mt-4 text-[12px] text-cream/45">
              For licensed insurance professionals only. Not intended for use in soliciting annuity
              sales from the public.
            </div>
            <div className="mt-3 flex gap-4 text-[12px]">
              <Link to="/privacy" className="underline hover:text-gold">
                Privacy policy
              </Link>
              <Link to="/terms" className="underline hover:text-gold">
                Terms
              </Link>
              <a href="#unsubscribe" className="underline hover:text-gold">
                Unsubscribe
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
