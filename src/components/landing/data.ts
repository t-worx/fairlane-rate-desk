import type { LucideIcon } from "lucide-react";

export const CARRIERS_A_PLUS_PLUS = ["MassMutual Ascend", "Reliance Standard"];
export const CARRIERS_A_PLUS = ["Allianz", "Athene", "North American", "National Life"];
export const CARRIERS_A = [
  "American Equity",
  "Fidelity & Guaranty",
  "Oxford Life",
  "American National",
  "Sagicor",
  "Royal Neighbors",
];

export const CARRIERS_A_MINUS = [
  "Clear Spring Life",
  "Aspida Life",
  "Knighthead Life",
  "Guaranty Income",
  "Talcott",
];

export const CONTRACT_ITEMS = [
  "Contracting paperwork",
  "A copy of your license",
  "A voided check",
  "AML training certificate",
  "E&O coverage",
  "Any carrier-specific product training",
];

export const TRACKING = {
  formId: "annuity-rate-alerts",
  formName: "Annuity Rate Alerts",
  trackingId: "tk_bcd7c1c099fc436cb5e39e03e6cf328c",
  locationId: "E28h1tflLMsaoYSwRm6y",
  projectId: "1796773444259900705",
  consentFieldId: "nCPx68rvidxSH7Lu4tb8",
} as const;

export type Tone = "default" | "navy" | "gold";

export interface BentoCardProps {
  icon: LucideIcon;
  title: string;
  body: string;
  className?: string;
  tone?: Tone;
}
