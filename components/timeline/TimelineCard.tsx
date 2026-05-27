"use client";

import { motion } from "framer-motion";
import type { TimelineItem } from "@/types/timeline";

const Dot = () => (
  <div
    className="shrink-0 rounded-full w-2.5 h-2.5 block absolute left-px md:left-1/2 transform md:-translate-x-1/2 top-1/2 -translate-y-1/2"
    style={{ background: "radial-gradient(circle, #994FF5, #FFC41F)" }}
  />
);

export default function TimelineCard({
  icon,
  year,
  title,
  desc,
  location,
  align,
  yearColor = "text-yellow-500",
}: TimelineItem) {
  const isLeft = align === "left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative"
    >
      <div className="flex flex-col items-center md:flex-row">
        <div className={`flex items-center w-full mx-auto ${isLeft ? "justify-start" : "md:justify-end"}`}>
          <div className={`w-full md:w-1/2 pl-7 md:pl-0 ${isLeft ? "md:pr-8 lg:pr-14" : "md:pl-8 lg:pl-14"}`}>
            <div className={`space-y-5 text-left md:${isLeft ? "text-right" : "text-left"}`}>
              <div>{icon}</div>
              <div className="mt-7">
                <div className={`flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-12 ${isLeft ? "lg:justify-end" : ""}`}>
                  {isLeft && <span className={`font-semibold ${yearColor}`}>{year}</span>}
                  <span className="text-xl font-semibold">{title}</span>
                  {!isLeft && <span className={`font-semibold ${yearColor}`}>{year}</span>}
                </div>
                <p className="mt-5 text-[#7780A2]">{desc}</p>
                <p className="mt-6 font-semibold">{location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Dot />
    </motion.div>
  );
}