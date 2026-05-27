import type { Stat, HeroConfig } from "@/types/hero";

export const HERO_CONFIG: HeroConfig = {
  email: process.env.NEXT_PUBLIC_HIRE_EMAIL ?? "",
  emailSubject: process.env.NEXT_PUBLIC_EMAIL_SUBJECT ?? "",
  emailBody: `Hello Tural,\n\nI came across your portfolio and I'm interested in hiring you for a front-end development project.\n\nPlease let me know your availability.\n\nBest regards,`,
  cvPath: process.env.NEXT_PUBLIC_CV_PATH ?? "",
  cvDownloadName: process.env.NEXT_PUBLIC_CV_DOWNLOAD_NAME ?? "",
};

export const STATS: Stat[] = [
  { value: "80+", label: "Worldwide Clients" },
  { value: "150+", label: "Project Done" },
  { value: "2+", label: "Years Experience" },
];