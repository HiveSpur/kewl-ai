export const email = "glenna@kewl-ai.com";

export const mailSubject = "AI consultation";

export const mailto = `mailto:${email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(
  "Hi Glenna,\n\nI'd like to book a consultation.\n\nWhat I do:\n\nWhere I'd like help:\n",
)}`;

export const title = "kewl-ai — AI help, in plain language";

export const description =
  "AI consulting in plain language for small businesses and individuals. Help with email, admin, customer questions, content, and reports. Book a free intro call.";

export const hourlyRate = 175;
export const blockHours = 4;
export const blockPrice = hourlyRate * blockHours;

export const nav = [
  { href: "/#help", label: "Help" },
  { href: "/#process", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "Questions" },
] as const;
