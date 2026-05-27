import type { TimelineItem } from "@/types/timeline";
import { Icon1, Icon2, Icon3And4 } from "@/components/timeline/TimelineIcons";
import { createElement } from "react";

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    icon: createElement(Icon1),
    year: "2024 - 2028",
    title: "Bachelor of English Philology",
    desc: "Currently studying English Philology with a focus on communication, language, and academic development while continuously improving technical and front-end development skills.",
    location: "Baku State University, Baku, Azerbaijan",
    align: "left",
    yearColor: "text-yellow-500",
  },
  {
    icon: createElement(Icon2),
    year: "2023 - 2024",
    title: "Front-End Development Bootcamp",
    desc: "Intensive front-end development course focused on HTML, CSS, JavaScript, React, and modern UI development practices.",
    location: "Remote / Self-paced Learning",
    align: "right",
    yearColor: "text-yellow-500",
  },
  {
    icon: createElement(Icon3And4),
    year: "2024 - Present",
    title: "Front-End Development Tutor / Assistant",
    desc: "Worked as a tutor assistant in a 6-month front-end development course, helping beginners learn HTML, CSS, JavaScript, and React.",
    location: "Baku, Azerbaijan / Online",
    align: "left",
    yearColor: "text-yellow-500",
  },
  {
    icon: createElement(Icon3And4),
    year: "2024 - Present",
    title: "Freelance Front-End Developer",
    desc: "Worked on multiple freelance projects including admin dashboards, landing pages, and UI components using React, Next.js, and Tailwind CSS.",
    location: "Remote / Azerbaijan",
    align: "right",
    yearColor: "text-purple-500",
  },
];