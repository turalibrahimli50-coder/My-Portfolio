export const FOOTER_CONFIG = {
  contact: {
    email: "turalibrahimli50@gmail.com",
    emailSubject: "Job Opportunity for Tural Ibrahimli",
    emailBody: [
      "Hello Tural,",
      "",
      "I came across your portfolio and I'm interested in working with you.",
      "",
      "Please let me know your availability.",
      "",
      "Best regards,",
    ].join("\n"),
    phone: "+994558170224",
    phoneDisplay: "+994 55 817 02 24",
    linkedin: "https://www.linkedin.com/in/tural-ibrahimli-164417292/",
  },
  social: [
    { id: "twitter",   label: "Twitter",   href: "#" },
    { id: "instagram", label: "Instagram", href: "#" },
    { id: "linkedin",  label: "LinkedIn",  href: "#" },
    { id: "facebook",  label: "Facebook",  href: "#" },
  ],
  images: {
    contactCartoon: "/contact-cartoon.png",
  },
  copyright: "© Copyright 2026 Nichol Themes. All Rights Reserved.",
} as const;