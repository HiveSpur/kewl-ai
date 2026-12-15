export const email = "glenna@kewl-ai.com";

export const mailSubject = "AI consultation";

export const mailto = `mailto:${email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(
  "Hello Glenna,\n\nI would like to request a consultation.\n\nI am writing for a business, or for myself:\n\nThe decision I need help with:\n",
)}`;

export const phoneDisplay = "(435) 256-2021";
export const phoneTel = "+14352562021";
export const phoneHref = `tel:${phoneTel}`;

export const title = "AI Consultant | St. George & Southern Utah | Kewl AI";

export const description =
  "AI consultant and custom software for St. George, Southern Utah, and the United States. 37 years of engineering for businesses and individuals.";

export const hourlyRate = 175;
export const blockHours = 4;
export const blockPrice = hourlyRate * blockHours;
export const sessionMinutes = 90;
export const sessionPrice = 199;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/individuals", label: "Individuals" },
  { href: "/claude-grok", label: "Claude & Grok" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
] as const;

export const teasers = [
  {
    href: "/services",
    label: "Services",
    line: "AI automation and custom software for Utah businesses.",
  },
  {
    href: "/individuals",
    label: "Individuals",
    line: "One-on-one AI coaching in St. George and Southern Utah.",
  },
  {
    href: "/claude-grok",
    label: "Claude & Grok",
    line: "Claude and Grok consulting, including Grok Bot setup, remote nationwide.",
  },
  {
    href: "/pricing",
    label: "Pricing",
    line: "Free consultation, $175 an hour, $199 coaching, and a $700 first block.",
  },
  {
    href: "/about",
    label: "About",
    line: "37 years of software development, based in Hurricane, Utah.",
  },
  {
    href: "/faq",
    label: "FAQ",
    line: "Cost, data, Claude and Grok, and local or nationwide work.",
  },
] as const;
