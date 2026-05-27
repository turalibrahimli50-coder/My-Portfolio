"use client";

import { motion, Variants } from "framer-motion";
import { INFO_ITEMS } from "@/constants/about";
import InfoItem from "@/components/about/InfoItem";
import SocialLinks from "@/components/about/SocialLinks";
import StarIcon from "@/components/about/StarIcon";
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};
const viewport = { once: true, amount: 0.3 };
export default function SecondWhite() {
  return (
    <section aria-labelledby="about-heading" className="scroll-mt-20 w-full py-24" id="about">
      <div className="container mx-auto px-4">
        <div className="flex flex-col justify-center items-start">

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
            about me
          </motion.button>

          <motion.div
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
            className="mt-7"
          >
            <h2
              id="about-heading"
              className="font-semibold text-[26px]/normal"
            >
              Hi! I&apos;m Tural Ibrahimli
            </h2>
            <p className="mt-6 text-[#7780A2] font-light">
              Passionate and results-driven Front-End Developer with experience
              in building modern, responsive, and user-friendly web applications.
              Skilled in React, Next.js, JavaScript, TypeScript, and responsive
              UI development. Focused on creating clean, accessible, and
              high-performance interfaces with attention to detail and user
              experience. Strong team collaborator with a problem-solving
              mindset, continuously learning new technologies to deliver
              impactful digital solutions.
            </p>
          </motion.div>
          <motion.div
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
            className="mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-x-6 gap-y-8 w-full"
          >
            {INFO_ITEMS.map((item) => (
              <InfoItem key={item.label} {...item} />
            ))}
            <SocialLinks />
          </motion.div>
        </div>
      </div>
    </section>
  );
}