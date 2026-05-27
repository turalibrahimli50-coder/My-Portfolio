"use client";
import { Variants } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import TimelineCard from "@/components/timeline/TimelineCard";
import { TIMELINE_ITEMS } from "@/constants/timeline";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const viewport = { once: true, amount: 0.3 } as const;

const VerticalLine = () => (
  <div className="w-0.5 bg-gray-200 absolute h-full left-0 md:left-1/2 md:-translate-x-1/2" />
);

export default function ThirdWhite() {
  return (
    <section className="w-full scroll-mt-20" id="portfolio">
      <div className="container mx-auto px-4">
        <div className="flex flex-col justify-center items-center py-16 md:py-24">

          <SectionHeader
            badge="portfolio"
            title="Education & Experience"
            desc="My journey in front-end development, education, and professional experience."
            titleColor="text-black"
            fadeUp={fadeUp}
            viewport={viewport}
          />

          <div className="grid grid-cols-1 mt-14 w-full">
            <div className="relative space-y-12 md:space-y-8">
              <VerticalLine />
              {TIMELINE_ITEMS.map((item) => (
                <TimelineCard key={item.title + item.year} {...item} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}