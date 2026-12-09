import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bell, BadgeCheck } from "lucide-react";
import { Field, inputCls } from "./primitives";
import { TRACKING } from "./data";
import { postTrackingEvent, getTrackingSessionId } from "@/lib/tracking";

export interface LeadFormProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  consent: boolean;
  submitted: boolean;
  onFirstName: (v: string) => void;
  onLastName: (v: string) => void;
  onEmail: (v: string) => void;
  onPhone: (v: string) => void;
  onConsent: (v: boolean) => void;
  onSubmit: () => void;
}

export function LeadForm(p: LeadFormProps) {
  const phoneTouched = p.phone.trim().length > 0;

  if (p.submitted) {
    return (
      <div className="rounded-lg border border-gold/40 bg-card p-6 shadow-lg shadow-navy/5 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-navy text-gold">
            <BadgeCheck className="size-5" aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-deep">You're on the list</h2>
            <p className="text-[13px] text-muted-foreground">Rate alerts are on the way.</p>
          </div>
        </div>
        <div className="my-5 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
        <p className="text-[14px] leading-relaxed text-muted-foreground">
          Watch your inbox — the next time a Fairlane carrier moves a rate, you'll see it the same
          day. When you're ready to contract and get alerts the moment they drop, reply to any email
          and we'll start your paperwork.
        </p>
        <div className="mt-5 rounded-xl bg-surface p-4 text-[13px] text-muted-foreground">
          <p className="font-semibold text-foreground">Clear Spring Life · 6.00%</p>
          <p className="mt-1">
            Featured this week — 5-year fixed annuity, A- rated, approved in Florida.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        p.onSubmit();
      }}
      className="rounded-lg border border-border/80 bg-card p-6 shadow-2xl shadow-navy/10 sm:p-9"
    >
      <div className="flex items-center gap-2.5">
        <Bell className="size-5 text-gold" aria-hidden />
        <h2 className="font-display text-2xl font-bold tracking-tight text-navy-deep sm:text-[26px]">
          Get rate alerts
        </h2>
      </div>
      <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
        Name and email is all we need. Add your mobile for texts and calls — optional.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <Field label="First name" htmlFor="first_name">
          <input
            id="first_name"
            name="first_name"
            required
            autoComplete="given-name"
            value={p.firstName}
            onChange={(e) => p.onFirstName(e.target.value)}
            className={inputCls}
          />
        </Field>
        <Field label="Last name" htmlFor="last_name">
          <input
            id="last_name"
            name="last_name"
            required
            autoComplete="family-name"
            value={p.lastName}
            onChange={(e) => p.onLastName(e.target.value)}
            className={inputCls}
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={p.email}
            onChange={(e) => p.onEmail(e.target.value)}
            className={inputCls}
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Mobile phone" htmlFor="phone" optional>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={p.phone}
            onChange={(e) => p.onPhone(e.target.value)}
            placeholder="Optional"
            className={inputCls}
          />
        </Field>
      </div>

      <div className="mt-5 rounded-lg border border-slate-200/80 bg-[#f1f4f9]/80 p-4 sm:p-5">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            name="mobile_consent"
            checked={p.consent}
            onChange={(e) => p.onConsent(e.target.checked)}
            className="mt-0.5 size-4 shrink-0 rounded border-slate-300 accent-[oklch(0.65_0.13_70)]"
          />
          <span className="text-[12px] leading-relaxed text-slate-600">
            Optional. I agree that Fairlane Financial Corporation and its agents may contact me at
            the phone number I provided, including by automated dialing, prerecorded or artificial
            voice (including AI-generated voice), text message, and voicemail. Consent is not a
            condition of contracting or of receiving rate alerts. Message frequency varies. Message
            and data rates may apply. Reply STOP to opt out, HELP for help.{" "}
            <Link to="/privacy" className="underline hover:text-gold">
              Privacy Policy
            </Link>
            {" · "}
            <Link to="/terms" className="underline hover:text-gold">
              Terms
            </Link>
          </span>
        </label>
      </div>

      <div className="mt-6 flex justify-center">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3.5 text-[15px] font-bold text-navy-deep shadow-sm transition hover:brightness-110 active:scale-[0.99]"
        >
          Send me rate alerts
        </button>
      </div>

      <p className="mt-5 text-center text-[12px] leading-normal text-muted-foreground">
        For licensed insurance professionals only. We don't sell your information.
      </p>
    </form>
  );
}

export function useLeadForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onPhone = (v: string) => {
    setPhone(v);
    if (v.trim() === "") setConsent(false);
  };

  const onSubmit = () => {
    if (submitted) return;
    const trackingPayload = {
      type: "external_form_submission" as const,
      timestamp: Date.now(),
      formId: TRACKING.formId,
      formData: {
        first_name: firstName,
        last_name: lastName,
        email,
        ...(phone.trim() ? { phone } : {}),
      },
      formLabels: {
        first_name: "First name",
        last_name: "Last name",
        email: "Email",
        ...(phone.trim() ? { phone: "Mobile phone" } : {}),
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: TRACKING.trackingId,
      locationId: TRACKING.locationId,
      projectId: TRACKING.projectId,
      sessionId: getTrackingSessionId(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent) ? "mobile" : "desktop",
        source: "ai_studio",
        projectId: TRACKING.projectId,
        formName: TRACKING.formName,
      },
    };

    postTrackingEvent(trackingPayload, {
      customFields: {
        [TRACKING.consentFieldId]: {
          label: "Mobile contact consent",
          value: consent,
        },
      },
    });

    setSubmitted(true);
  };

  return {
    firstName,
    lastName,
    email,
    phone,
    consent,
    submitted,
    setFirstName,
    setLastName,
    setEmail,
    onPhone,
    setConsent,
    onSubmit,
  };
}
