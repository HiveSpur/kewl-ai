export const email = "glenna@kewl-ai.com";

export const mailSubject = "AI consultation";

export const mailto = `mailto:${email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(
  "Hello Glenna,\n\nI would like to request a consultation.\n\nI am writing for a business, or for myself:\n\nThe decision I need help with:\n",
)}`;

export const title = "Kewl AI — AI advisory for work and life";

export const description =
  "Kewl AI helps businesses and individuals save time and cut overhead with AI automation, from revenue and operations to personal admin. Request a consultation.";

export const hourlyRate = 175;
export const blockHours = 4;
export const blockPrice = hourlyRate * blockHours;

export const nav = [
  { href: "/#practice", label: "Services" },
  { href: "/#engagement", label: "Engagement" },
  { href: "/#fees", label: "Fees" },
  { href: "/#questions", label: "Questions" },
] as const;
