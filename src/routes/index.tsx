import { createFileRoute } from "@tanstack/react-router";
import {
  AnnounceBar,
  Header,
  Hero,
  RateFeature,
  BenefitsGrid,
  KeepYourContracts,
  CarrierRatings,
  HowContracting,
  WhatWeDo,
  Footer,
} from "@/components/landing/Sections";
import { LeadForm, useLeadForm } from "@/components/landing/LeadForm";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const form = useLeadForm();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <AnnounceBar />
      <Header />
      <main>
        <Hero>
          <LeadForm
            firstName={form.firstName}
            lastName={form.lastName}
            email={form.email}
            phone={form.phone}
            consent={form.consent}
            submitted={form.submitted}
            onFirstName={form.setFirstName}
            onLastName={form.setLastName}
            onEmail={form.setEmail}
            onPhone={form.onPhone}
            onConsent={form.setConsent}
            onSubmit={form.onSubmit}
          />
        </Hero>
        <RateFeature />
        <BenefitsGrid />
        <KeepYourContracts />
        <CarrierRatings />
        <HowContracting />
        <WhatWeDo />
      </main>
      <Footer />
    </div>
  );
}
