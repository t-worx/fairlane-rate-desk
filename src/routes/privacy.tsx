import { createFileRoute } from "@tanstack/react-router";
import { LegalShell, LegalSection, LegalList } from "@/components/landing/LegalShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Fairlane Financial" },
      {
        name: "description",
        content:
          "How Fairlane Financial Corporation collects and uses information from licensed insurance professionals who sign up for annuity rate alerts at annuityagentdesk.com.",
      },
      { property: "og:title", content: "Privacy Policy — Fairlane Financial" },
      {
        property: "og:description",
        content:
          "How Fairlane Financial Corporation collects and uses information from licensed insurance professionals at annuityagentdesk.com.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://annuityagentdesk.com/privacy" }],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalShell title="Privacy Policy" updated="Last updated · December 2026">
      <LegalSection title="Who we are">
        <p>
          Fairlane Financial Corporation (&ldquo;Fairlane,&rdquo; &ldquo;we,&rdquo;
          &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is an annuity marketing organization in
          Plantation, Florida — chartered in 1955, now in its third generation of family ownership,
          and not owned by any insurance carrier. We operate annuityagentdesk.com.
        </p>
        <p>
          This policy describes what information we collect from licensed insurance professionals
          who use this site and how we use it.
        </p>
      </LegalSection>

      <LegalSection title="Information we collect">
        <p>When you sign up for rate alerts, we collect:</p>
        <LegalList
          items={["First name and last name", "Email address", "Mobile phone number (optional)"]}
        />
        <p>
          If you later proceed to contracting, we may also collect your insurance license, AML
          training certificate, proof of E&amp;O coverage, a voided check, and any carrier-specific
          items required to complete your appointment.
        </p>
      </LegalSection>

      <LegalSection title="How we use your information">
        <LegalList
          items={[
            "To send annuity rate alerts when one of our 27 carriers changes a rate",
            "To contact you about contracting with Fairlane and its carriers",
            "To answer your product and policy questions",
          ]}
        />
      </LegalSection>

      <LegalSection title="Phone contact &amp; consent">
        <p>
          If you provide your mobile phone number and check the consent box on the sign-up form,
          Fairlane Financial Corporation and its agents may contact you at the number you provided,
          including by automated dialing, prerecorded or artificial voice (including AI-generated
          voice), text message, and voicemail. Consent is not a condition of contracting or of
          receiving rate alerts. Message frequency varies. Message and data rates may apply. Reply
          STOP to opt out, HELP for help.
        </p>
      </LegalSection>

      <LegalSection title="What we don&rsquo;t do">
        <p>We do not sell your information to third parties.</p>
        <p>
          No mobile information will be shared with third parties or affiliates for marketing or
          promotional purposes. Information sharing with subcontractors in support services, such as
          customer service, is permitted. All other use case categories exclude text messaging
          originator opt-in data and consent; this information will not be shared with any third
          parties.
        </p>
      </LegalSection>

      <LegalSection title="Data retention &amp; deletion">
        <p>
          We retain your information for as long as you are receiving rate alerts or are otherwise
          engaged with Fairlane. You may request deletion of your information at any time by
          contacting us at the address below.
        </p>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>
          We may update this policy from time to time. The date above reflects the most recent
          revision.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="font-semibold text-foreground">Fairlane Financial Corporation</p>
          <p className="mt-1">1200 S. Pine Is. Rd. #100</p>
          <p>Plantation, FL 33324</p>
          <p className="mt-1 text-navy">annuityagentdesk.com</p>
        </div>
      </LegalSection>
    </LegalShell>
  );
}
