"use client";
import { motion, Variants } from "framer-motion";
import StarIcon from "@/components/about/StarIcon";

interface SectionHeaderProps {
  badge: string;
  title: string;
  desc: string;
  fadeUp: Variants;
  viewport: object;
  titleColor?: string;
}

export default function SectionHeader({
  badge,
  title,
  desc,
  fadeUp,
  viewport,
  titleColor = "text-white",
}: SectionHeaderProps) {
  return (
    <>
      <motion.button
        custom={0}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
        type="button"
        className="flex justify-center items-center uppercase text-sm font-semibold text-white bg-[#9A4FF5] gap-2.5 rounded-full px-5 py-3"
      >
        <StarIcon />
        {badge}
      </motion.button>

    <motion.p
  custom={1}
  initial="hidden"
  whileInView="visible"
  viewport={viewport}
  variants={fadeUp}
  className={`${titleColor} uppercase font-semibold mt-7 text-[26px] text-center`}
>
  {title}
</motion.p>

      <motion.p
        custom={2}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
        className="text-center text-base font-normal max-w-[708px] text-[#7780A2] mt-7"
      >
        {desc}
      </motion.p>
    </>
  );
}