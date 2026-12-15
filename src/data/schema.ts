import { email } from "./site";

/** Telephone in the form requested for structured data. The visible number is (435) 256-2021. */
export const schemaTelephone = "+1-435-256-2021";

export function businessId(site: URL) {
  return new URL("/#business", site).href;
}

const address = {
  "@type": "PostalAddress",
  addressLocality: "Hurricane",
  addressRegion: "UT",
  addressCountry: "US",
};

const areaServed = [
  { "@type": "City", name: "St. George" },
  { "@type": "City", name: "Cedar City" },
  { "@type": "AdministrativeArea", name: "Washington County" },
  { "@type": "AdministrativeArea", name: "Southern Utah" },
  { "@type": "State", name: "Utah" },
  { "@type": "Country", name: "United States" },
];

export function businessNode(site: URL, description: string, full: boolean) {
  const node: Record<string, unknown> = {
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": businessId(site),
    name: "Kewl AI",
    url: new URL("/", site).href,
    telephone: schemaTelephone,
    email,
    address,
  };
  if (!full) return node;
  node.areaServed = areaServed;
  node.priceRange = "$175 per hour";
  node.currenciesAccepted = "USD";
  node.logo = {
    "@type": "ImageObject",
    url: new URL("/icon-512.png", site).href,
    width: 512,
    height: 512,
  };
  node.image = {
    "@type": "ImageObject",
    url: new URL("/og.png", site).href,
    width: 1200,
    height: 630,
  };
  node.description = description;
  return node;
}

export function organizationNode(site: URL, founderImage?: string) {
  const node: Record<string, unknown> = {
    "@type": "Organization",
    "@id": new URL("/#organization", site).href,
    name: "Kewl AI",
    url: new URL("/", site).href,
    logo: new URL("/icon-512.png", site).href,
    email,
    telephone: schemaTelephone,
    address,
  };
  if (founderImage) {
    node.founder = {
      "@type": "Person",
      name: "Glenna Kamholz",
      image: founderImage,
    };
  }
  return node;
}

export function websiteNode(site: URL) {
  return {
    "@type": "WebSite",
    "@id": new URL("/#website", site).href,
    name: "Kewl AI",
    url: new URL("/", site).href,
    publisher: { "@id": new URL("/#organization", site).href },
  };
}

export function breadcrumbNode(site: URL, label: string, path: string) {
  const page = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: new URL("/", site).href,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label,
        item: new URL(page, site).href,
      },
    ],
  };
}

export function offerNodes(
  site: URL,
  fees: { name: string; price: string; unit: string; body: string }[],
) {
  const amounts: Record<string, string> = {
    "No charge": "0",
    $175: "175",
    $199: "199",
    $700: "700",
  };
  return fees.map((fee) => ({
    "@type": "Service",
    name: fee.name,
    description: fee.body,
    provider: { "@id": businessId(site) },
    offers: {
      "@type": "Offer",
      price: amounts[fee.price],
      priceCurrency: "USD",
      description: fee.unit,
    },
  }));
}

export function faqNode(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}
