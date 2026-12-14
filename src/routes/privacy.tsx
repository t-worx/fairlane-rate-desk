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

      <LegalSection title="Information you give us">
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

      <LegalSection title="Information collected automatically">
        <p>
          When you submit the sign-up form, our form service records the page you submitted from,
          your browser and device type, and a session identifier that ties the submission to that
          visit. We use this to confirm the form worked and to understand which pages bring agents
          to the site.
        </p>
      </LegalSection>

      <LegalSection title="How we use your information">
        <LegalList
          items={[
            "To send annuity rate alerts when one of the carriers Fairlane represents changes a rate",
            "To contact you about contracting with Fairlane and its carriers",
            "To answer your product and policy questions",
            "To keep records of who receives our alerts and who has asked us to stop",
          ]}
        />
      </LegalSection>

      <LegalSection title="Phone contact &amp; consent">
        <p>
          If you provide your mobile phone number and check both consent boxes on the sign-up form,
          Fairlane Financial Corporation may contact you at the number you provided.
        </p>
        <p>
          The first box covers non-marketing messages: inquiry responses, informational follow-ups,
          and service-related confirmations. Message frequency varies, up to 4 messages per month.
          Message &amp; data rates may apply. Text HELP for assistance. Reply STOP to opt out.
        </p>
        <p>
          The second box covers promotional notifications: annuity product updates, annuity
          marketing information, and industry education content. Message frequency varies, up to 4
          messages per month. Message &amp; data rates may apply. Text HELP for assistance. Reply
          STOP to opt out.
        </p>
        <p>Consent is not a condition of contracting with Fairlane.</p>
      </LegalSection>

      <LegalSection title="Who we share information with">
        <p>We share information only as needed to run the service:</p>
        <LegalList
          items={[
            "Carriers you ask to be appointed with, so they can process your contracting paperwork",
            "Service providers that deliver our email and record form submissions, under agreements that limit their use of the data to providing that service",
            "Regulators, courts, or other parties when the law requires it",
          ]}
        />
        <p>We do not sell your information.</p>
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

      <LegalSection title="Cookies &amp; session identifiers">
        <p>
          This site does not use advertising or third-party marketing cookies. Our form service may
          set a session identifier so that a submission can be matched to the visit that produced
          it. You can clear or block cookies in your browser; the sign-up form still works.
        </p>
      </LegalSection>

      <LegalSection title="Data retention &amp; deletion">
        <p>
          We retain your information for as long as you are receiving rate alerts or are otherwise
          engaged with Fairlane. You may request deletion of your information at any time by
          contacting us at the address below.
        </p>
      </LegalSection>

      <LegalSection title="Your choices">
        <LegalList
          items={[
            "Unsubscribe from rate alerts using the link in any alert email",
            "Reply STOP to any text message to stop texts, or HELP for help",
            "Ask us to correct or delete the information we hold about you",
          ]}
        />
        <p>
          Requests can be sent to the address at the bottom of this page. We will honor them within
          a reasonable time.
        </p>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          Information you submit is transmitted over an encrypted connection and stored in systems
          we control or that our service providers operate on our behalf. No method of transmission
          or storage is completely secure, so we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          This site is for licensed insurance professionals and is not directed to anyone under 18.
          We do not knowingly collect information from children.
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
