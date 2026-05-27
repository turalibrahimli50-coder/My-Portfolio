import type { ReactNode } from "react";

export interface TimelineItem {
  icon: ReactNode;
  year: string;
  title: string;
  desc: string;
  location: string;
  align: "left" | "right";
  yearColor?: string;
}