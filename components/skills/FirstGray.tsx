"use client";

import { Variants } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import SkillCard from "@/components/skills/SkillCard";
import { SKILLS } from "@/constants/skills";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};

const viewport = { once: true, amount: 0.3 } as const;

export default function FirstGray() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">

        <div className="flex flex-col items-center text-center">
          <SectionHeader
            badge="skills"
            title="My Technical Skills"
            desc="A collection of technologies I work with daily to build modern, responsive and high-performance web applications."
            titleColor="text-black"
            fadeUp={fadeUp}
            viewport={viewport}
          />
        </div>

        <div className="flex flex-wrap justify-center gap-7 mt-14">
          {SKILLS.map((skill, i) => (
            <SkillCard
              key={skill.name}
              {...skill}
              index={i + 1}
              variants={fadeUp}
              viewport={viewport}
            />
          ))}
        </div>

      </div>
    </section>
  );
}