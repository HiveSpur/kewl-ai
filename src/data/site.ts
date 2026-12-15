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
  "AI consulting for St. George, Cedar City, and Southern Utah. Advice first, then we design and build. 37 years. From $175 an hour.";

export const hourlyRate = 175;
export const blockHours = 4;
export const blockPrice = hourlyRate * blockHours;
export const sessionMinutes = 90;
export const sessionPrice = 199;

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/individuals/", label: "Individuals" },
  { href: "/claude-grok/", label: "Claude & Grok" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/about/", label: "About" },
  { href: "/faq/", label: "FAQ" },
] as const;

export function samePage(pathname: string, href: string) {
  const current = pathname.replace(/\/$/, "") || "/";
  const target = href.split("#")[0].replace(/\/$/, "") || "/";
  return current === target;
}

export const teasers = [
  {
    href: "/services/",
    label: "Services",
    line: "Automation consulting for small businesses in St. George, Cedar City, and Southern Utah.",
  },
  {
    href: "/individuals/",
    label: "Individuals",
    line: "Inbox, calendar, writing, research, Claude, Grok, and a personal Grok Bot.",
  },
  {
    href: "/claude-grok/",
    label: "Claude & Grok",
    line: "Claude and Grok consulting, including Grok Bot setup, remote nationwide.",
  },
  {
    href: "/pricing/",
    label: "Pricing",
    line: "Free consultation, $175 an hour, $199 coaching, and a $700 first block.",
  },
  {
    href: "/about/",
    label: "About",
    line: "37 years of software development, based in Hurricane, Utah.",
  },
  {
    href: "/faq/",
    label: "FAQ",
    line: "Cost, data, Claude and Grok, and local or nationwide work.",
  },
] as const;
