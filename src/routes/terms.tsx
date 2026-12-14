import { createFileRoute } from "@tanstack/react-router";
import { LegalShell, LegalSection } from "@/components/landing/LegalShell";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms — Fairlane Financial" },
      {
        name: "description",
        content:
          "Terms for licensed insurance professionals using annuityagentdesk.com. Fairlane Financial Corporation is an annuity marketing organization, not a carrier or underwriter.",
      },
      { property: "og:title", content: "Terms — Fairlane Financial" },
      {
        property: "og:description",
        content:
          "Terms for licensed insurance professionals using annuityagentdesk.com. Fairlane Financial Corporation, an annuity marketing organization in Plantation, FL.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://annuityagentdesk.com/terms" }],
  }),
  component: Terms,
});

function Terms() {
  return (
    <LegalShell title="Terms" updated="Last updated · December 2026">
      <LegalSection title="Who this site is for">
        <p>
          annuityagentdesk.com is intended for licensed insurance professionals only. It is not
          intended for use in soliciting annuity sales from the public.
        </p>
      </LegalSection>

      <LegalSection title="About Fairlane">
        <p>
          Fairlane Financial Corporation is an annuity marketing organization in Plantation, Florida
          — chartered in 1955, now in its third generation of family ownership, and not owned by any
          insurance carrier. Fairlane represents a panel of annuity carriers.
        </p>
      </LegalSection>

      <LegalSection title="Rate alerts">
        <p>
          Rate alerts are provided as a courtesy to contracted agents and to professionals who have
          signed up on this site. Rates are set by the issuing carriers and are subject to change
          without notice. Fairlane does not set carrier rates. Alerts are sent as a convenience and
          delivery is not guaranteed.
        </p>
      </LegalSection>

      <LegalSection title="Carrier ratings">
        <p>
          AM Best financial strength ratings shown on this site are ratings of the issuing carriers,
          provided for reference. Ratings are subject to change. Neither Fairlane Financial
          Corporation nor this page is a carrier or underwriter.
        </p>
      </LegalSection>

      <LegalSection title="Contracting">
        <p>
          Contracting with Fairlane does not disturb any contract you already hold elsewhere.
          Carriers pay Fairlane for distribution — Fairlane takes no share of your commission. You
          contract with and are paid directly by each carrier. Most agents are live within two days
          to a week.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>
          You agree to use this site only for lawful purposes and only in your capacity as a
          licensed insurance professional. Do not submit information that is false, or that belongs
          to someone else without their permission.
        </p>
      </LegalSection>

      <LegalSection title="Intellectual property">
        <p>
          The text, layout, and design of this site belong to Fairlane Financial Corporation.
          Carrier names and ratings are the property of the respective carriers and rating agencies
          and are used for reference.
        </p>
      </LegalSection>

      <LegalSection title="No advice, no offer">
        <p>
          Nothing on this site is legal, tax, or investment advice, and nothing on it is an offer to
          sell or a solicitation to buy an annuity. Annuity products are issued by the carriers and
          are subject to their terms, conditions, and suitability requirements.
        </p>
      </LegalSection>

      <LegalSection title="No warranties">
        <p>
          This site does not guarantee the availability of any product, rate, or carrier
          appointment. Information is provided for reference and may be updated or removed without
          notice.
        </p>
      </LegalSection>

      <LegalSection title="Limitation">
        <p>
          Fairlane is not a carrier or underwriter. Annuity products are issued by the carriers, not
          by Fairlane. All products are subject to the terms, conditions, and underwriting
          requirements of the issuing carrier.
        </p>
        <p>
          To the extent permitted by law, Fairlane is not liable for indirect, incidental, or
          consequential damages arising from your use of this site or reliance on the information on
          it.
        </p>
      </LegalSection>

      <LegalSection title="Governing law">
        <p>
          These terms are governed by the laws of the State of Florida, without regard to its
          conflict-of-law rules.
        </p>
      </LegalSection>

      <LegalSection title="Changes to these terms">
        <p>
          We may update these terms from time to time. The date above reflects the most recent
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
