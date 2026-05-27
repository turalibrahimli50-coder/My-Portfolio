"use client";

import { motion, Variants } from "framer-motion";
import StarIcon from "@/components/about/StarIcon";
import ServiceCard from "@/components/services/ServiceCard";
import { SERVICE_CARDS } from "@/constants/services";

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

const viewport = { once: true, amount: 0.3 } as const;

export default function FirstBlue() {
  return (
    <section aria-labelledby="services-heading" className="w-full py-24 bg-[#0F0F1A] scroll-mt-20" id="services">
      <div className="container mx-auto px-4">
        <div className="flex flex-col justify-center items-center">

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
            services
          </motion.button>

          <motion.h2
            id="services-heading"
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
            className="text-white uppercase font-semibold mt-7 text-[26px]"
          >
            services I offer
          </motion.h2>

          <motion.p
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
            className="text-center text-base font-normal max-w-[708px] text-[#7780A2] mt-7"
          >
            We build modern, responsive, and high-performance web applications
            that deliver seamless user experiences across all devices. Focused
            on clean code, accessibility, and scalable front-end architecture
            using modern technologies like React, Next.js, and TypeScript.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 w-full mt-10">
            {SERVICE_CARDS.map((card, i) => (
              <ServiceCard
                key={card.title}
                {...card}
                index={i + 3}
                variants={fadeUp}
                viewport={viewport}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}