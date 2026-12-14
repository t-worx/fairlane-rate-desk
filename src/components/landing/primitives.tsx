import type { LucideIcon } from "lucide-react";
import type { Tone } from "./data";

export const inputCls =
  "w-full rounded-md border border-slate-200/90 bg-[#f1f4f9] px-4 py-3 text-[14px] text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20";

export function CheckDot() {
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

export function Logo() {
  return (
    <span className="grid size-9 place-items-center rounded-xl bg-navy text-gold">
      <span className="font-display text-lg font-extrabold leading-none">F</span>
    </span>
  );
}

export function SectionHeading({
  kicker,
  title,
  sub,
  center = false,
  noWrapSub = false,
}: {
  kicker: string;
  title: string;
  sub?: string;
  center?: boolean;
  noWrapSub?: boolean;
}) {
  return (
    <div
      className={`max-w-2xl ${center ? "mx-auto text-center" : ""} ${noWrapSub ? "sm:max-w-none" : ""}`}
    >
      <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-gold">{kicker}</span>
      <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-navy-deep sm:text-3xl">
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-3 text-[17px] leading-relaxed text-muted-foreground sm:text-[18px] ${noWrapSub ? "sm:whitespace-nowrap" : ""}`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

export function BentoCard({
  icon: Icon,
  title,
  body,
  className,
  tone = "default",
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  className?: string;
  tone?: Tone;
}) {
  const tones = {
    default: "bg-card text-foreground border-border hover:border-gold/40",
    navy: "bg-navy text-cream border-transparent hover:border-gold/30",
    gold: "bg-gold-soft/70 text-navy-deep border-gold/30 hover:border-gold/60",
  } as const;
  const iconTones = {
    default: "text-gold",
    navy: "text-gold",
    gold: "text-navy",
  } as const;
  const bodyTones = {
    default: "text-muted-foreground",
    navy: "text-cream/75",
    gold: "text-navy-deep/80",
  } as const;
  return (
    <div
      className={`flex flex-col gap-4 rounded-2xl border p-6 shadow-none transition duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md motion-reduce:hover:translate-y-0 sm:p-7 ${tones[tone]} ${className ?? ""}`}
    >
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-xl ${tone === "default" ? "bg-navy/5" : "bg-white/10"}`}
      >
        <Icon className={`size-5 ${iconTones[tone]}`} aria-hidden />
      </span>
      <div>
        <h3 className="font-display text-lg font-bold tracking-tight">{title}</h3>
        <p className={`mt-2 text-[15px] leading-relaxed ${bodyTones[tone]}`}>{body}</p>
      </div>
    </div>
  );
}

export function Field({
  label,
  htmlFor,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 flex items-center gap-2 text-[14px] font-semibold text-slate-800"
      >
        <span>{label}</span>
        {optional && (
          <span className="rounded-full bg-slate-200/70 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            optional
          </span>
        )}
      </label>
      {children}
    </div>
  );
}
