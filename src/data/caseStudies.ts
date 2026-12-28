// Real client case studies only. Nothing here shows on the site until an entry
// is added. Add one only with the client's permission and real, checkable
// figures. Each entry shows on /portfolio and on the service page(s) listed in
// `services`, and is added to the pages' schema.
//
// Example shape (do not publish without real data):
// {
//   id: "clinic-name-meta-ads",
//   client: "Client name",
//   industry: "Healthcare",
//   location: "Hyderabad, India",
//   services: ["google-meta-ads"],
//   challenge: "What the client needed, in one or two sentences.",
//   work: "What AutoDigiX did, in one or two sentences.",
//   results: ["40 more enquiries a month within 3 months", "Cost per lead down 30%"],
//   period: "Jan to Mar 2027",
//   quote: { text: "Optional words from the client.", name: "Full name", role: "Owner" },
// }

export type ServiceSlug =
  "ai-automations" | "software-development" | "seo-optimization" | "google-meta-ads";

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  location: string;
  services: ServiceSlug[];
  challenge: string;
  work: string;
  results: string[];
  period?: string;
  quote?: { text: string; name: string; role: string };
}

export const CASE_STUDIES: CaseStudy[] = [];
