export const email = "glenna@kewl-ai.com";

export const mailSubject = "AI consultation";

export const mailto = `mailto:${email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(
  "Hello Glenna,\n\nI would like to request a consultation.\n\nI am writing for a business, or for myself:\n\nThe decision I need help with:\n",
)}`;

export const title = "Kewl AI — Custom software and AI";

export const description =
  "Kewl AI builds custom software and AI systems for businesses and individuals. 37 years of engineering. Request a consultation.";

export const hourlyRate = 175;
export const blockHours = 4;
export const blockPrice = hourlyRate * blockHours;
export const sessionMinutes = 90;
export const sessionPrice = 199;

export const nav = [
  { href: "/#practice", label: "Services" },
  { href: "/#platforms", label: "Platforms" },
  { href: "/#where", label: "Where" },
  { href: "/#fees", label: "Fees" },
  { href: "/#questions", label: "Questions" },
] as const;
