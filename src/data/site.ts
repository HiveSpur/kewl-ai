export const email = "glenna@kewl-ai.com";

export const mailSubject = "AI consultation";

export const mailto = `mailto:${email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(
  "Hello Glenna,\n\nI would like to request a consultation.\n\nOrganization:\n\nThe decision I need help with:\n",
)}`;

export const title = "kewl.ai — AI advisory for owners and executives";

export const description =
  "kewl.ai advises owners and individuals on AI strategy, automation, tool selection, adoption, and responsible use. Request a consultation.";

export const hourlyRate = 175;
export const blockHours = 4;
export const blockPrice = hourlyRate * blockHours;

export const nav = [
  { href: "/#practice", label: "Advisory" },
  { href: "/#engagement", label: "Engagement" },
  { href: "/#fees", label: "Fees" },
  { href: "/#questions", label: "Questions" },
] as const;
