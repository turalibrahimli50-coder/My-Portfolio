import type { ServiceCard } from "@/types/services";

export const SERVICE_CARDS: ServiceCard[] = [
  {
    src: "https://nichol-vuejs.vercel.app/img/services-1.1792ab0f.svg",
    alt: "Frontend Development",
    title: "Frontend Development",
    desc: "Crafting fast, responsive and scalable web interfaces with a strong focus on clean architecture and performance.",
  },
  {
    src: "https://nichol-vuejs.vercel.app/img/services-2.fa261fa9.svg",
    alt: "UI Implementation",
    title: "UI Implementation",
    desc: "Translating UI/UX designs into pixel-perfect, reusable components. Ensuring consistency, responsiveness and cross-browser compatibility in every layout.",
  },
  {
    src: "https://nichol-vuejs.vercel.app/img/services-3.f809e65c.svg",
    alt: "Motion & Interaction Development",
    title: "Motion & Interaction Development",
    desc: "Implementing smooth animations and interactive elements to enhance user engagement and improve overall interface experience.",
  },
] as const;