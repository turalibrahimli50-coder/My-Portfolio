"use client";

import { motion, Variants, UseInViewOptions } from "framer-motion";
import Image from "next/image";
import type { Skill } from "@/types/skills";

interface SkillCardProps extends Skill {
  index: number;
  variants: Variants;
  viewport: UseInViewOptions;
}

export default function SkillCard({ src, name, level, index, variants, viewport }: SkillCardProps) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      className="flex-1 px-5 text-center border-2 rounded-full border-gray-200 py-7"
    >
      <Image src={src} alt={name} width={30} height={30} className="inline-block" />
      <p className="mt-3 text-sm font-semibold whitespace-nowrap">{name}</p>
      <p className="mt-2 text-sm font-semibold text-[#7780A2]">{level}</p>
    </motion.div>
  );
}