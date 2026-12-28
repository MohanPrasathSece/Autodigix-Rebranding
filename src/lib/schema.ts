// One source for the business details used in JSON-LD and on the page.
// Keep the name, address and phone exactly the same everywhere (Google Business
// Profile, directories, this site), because search engines and AI tools match them.

export const SITE_URL = "https://www.autodigix.com";
export const ORG_ID = `${SITE_URL}/#organization`;
export const LOCAL_BUSINESS_ID = `${SITE_URL}/#localbusiness`;

export const BUSINESS = {
  name: "AutoDigiX",
  phone: "+91-8639191907",
  phoneDisplay: "+91 86391 91907",
  phoneHref: "tel:+918639191907",
  email: "info@autodigix.com",
  street: "Sidharth Nagar, SR Nagar",
  city: "Hyderabad",
  region: "Telangana",
  postalCode: "500038",
  country: "IN",
  countryName: "India",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=AutoDigiX%2C%20Sidharth%20Nagar%2C%20SR%20Nagar%2C%20Hyderabad%20500038",
  sameAs: [
    "https://www.instagram.com/autodigix/",
    "https://www.linkedin.com/company/autodigix/",
    "https://www.facebook.com/profile.php?id=61585845454471",
  ],
};

/** "Sidharth Nagar, SR Nagar, Hyderabad 500038, Telangana, India" */
export const ADDRESS_TEXT = `${BUSINESS.street}, ${BUSINESS.city} ${BUSINESS.postalCode}, ${BUSINESS.region}, ${BUSINESS.countryName}`;

export const POSTAL_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: BUSINESS.street,
  addressLocality: BUSINESS.city,
  addressRegion: BUSINESS.region,
  postalCode: BUSINESS.postalCode,
  addressCountry: BUSINESS.country,
};

export const AREA_SERVED = [
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Place", name: "Worldwide" },
];

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: BUSINESS.name,
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "AutoDigiX is a Hyderabad-based agency for AI automation, AI agents, software development, SEO and Google and Meta ads, working with businesses in India and worldwide.",
  address: POSTAL_ADDRESS,
  email: BUSINESS.email,
  telephone: BUSINESS.phone,
  areaServed: AREA_SERVED,
  knowsAbout: [
    "AI automation",
    "AI agents",
    "AI calling agents",
    "WhatsApp automation",
    "Custom software development",
    "Custom CRM development",
    "Search engine optimization",
    "Local SEO",
    "Google Ads",
    "Meta Ads",
  ],
  sameAs: BUSINESS.sameAs,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: BUSINESS.phone,
    email: BUSINESS.email,
    contactType: "customer service",
    availableLanguage: ["English", "Hindi", "Telugu"],
  },
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": LOCAL_BUSINESS_ID,
  name: BUSINESS.name,
  url: SITE_URL,
  image: `${SITE_URL}/logo.png`,
  logo: `${SITE_URL}/logo.png`,
  description:
    "AI automation, software development, SEO and Google and Meta ads agency in SR Nagar, Hyderabad, serving businesses in India and worldwide.",
  telephone: BUSINESS.phone,
  email: BUSINESS.email,
  address: POSTAL_ADDRESS,
  hasMap: BUSINESS.mapsUrl,
  areaServed: AREA_SERVED,
  parentOrganization: { "@id": ORG_ID },
  sameAs: BUSINESS.sameAs,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "18:00",
  },
};

export function faqPageSchema(faqs: { question: string; answer: string }[], url?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(url ? { "@id": `${url}#faq`, url } : {}),
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export const ldScript = (data: unknown) => ({
  type: "application/ld+json",
  children: JSON.stringify(data),
});
