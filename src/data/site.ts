export const email = "glenna@kewl-ai.com";

export const mailSubject = "AI consultation";

export const mailto = `mailto:${email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(
  "Hello Glenna,\n\nI would like to request a consultation.\n\nI am writing for a business, or for myself:\n\nThe decision I need help with:\n",
)}`;

export const phoneDisplay = "(435) 256-2021";
export const phoneTel = "+14352562021";
export const phoneHref = `tel:${phoneTel}`;

export const title = "Kewl AI — Custom software and AI";

export const description =
  "Kewl AI builds custom software and AI systems for businesses and individuals. 37 years of engineering. Request a consultation.";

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
    line: "Custom software and AI solutions built around real-world results.",
  },
  {
    href: "/individuals",
    label: "Individuals",
    line: "One-on-one personal AI coaching for everyday life.",
  },
  {
    href: "/claude-grok",
    label: "Claude & Grok",
    line: "Claude, including Claude Code, and Grok, including Grok Bot setup.",
  },
  {
    href: "/pricing",
    label: "Pricing",
    line: "Costs agreed upon before any paid work begins.",
  },
  {
    href: "/about",
    label: "About",
    line: "37 years of software development, and a four-stage engagement.",
  },
  {
    href: "/faq",
    label: "FAQ",
    line: "Cost, information handling, platforms, and where we work.",
  },
] as const;
