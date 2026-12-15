import type { LucideIcon } from "lucide-react";

export const CARRIERS_A_PLUS_PLUS = ["Reliance Standard"];
export const CARRIERS_A_PLUS = ["Allianz", "Athene", "National Life", "North American"];
export const CARRIERS_A = ["Oceanview Life", "Oxford Life", "Sagicor"];
export const CARRIERS_A_MINUS = [
  "Aspida Life",
  "Axonic",
  "Clear Spring Life",
  "Guaranty Income",
  "Knighthead Life",
];
export const CARRIERS_B_PLUS_PLUS = ["American Gulf", "EquiTrust", "Nassau Life"];
export const CARRIERS_B_PLUS = ["Wichita National"];
export const CARRIERS_B = ["SILAC"];
export const CARRIERS_B_MINUS = ["Mountain Life"];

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
  consentInfoFieldId: "ZNuYZrRpsfdi62EO4heU",
  consentPromoFieldId: "ggqhBQYxvQyxYMsLrmWw",
} as const;

export type Tone = "default" | "navy" | "gold";

export interface BentoCardProps {
  icon: LucideIcon;
  title: string;
  body: string;
  className?: string;
  tone?: Tone;
}
