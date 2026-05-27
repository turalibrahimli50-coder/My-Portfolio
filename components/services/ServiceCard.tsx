import Image from "next/image";
import { motion } from "framer-motion";
import type { ServiceCard } from "@/types/services";
import { Variants, UseInViewOptions } from "framer-motion";

interface ServiceCardProps extends ServiceCard {
  index: number;
  variants: Variants;
  viewport: UseInViewOptions;
}

export default function ServiceCard({ src, alt, title, desc, index, variants, viewport }: ServiceCardProps) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={variants}
      className="flex flex-col justify-start items-start gap-4 border-2 border-white/10 p-7 space-y-5 bg-gradient-to-b from-white/[4%] to-transparent bg-[#0E141F] rounded-lg"
    >
      <Image src={src} alt={alt} width={48} height={48} />
      <h3 className="text-xl font-semibold text-white">{title}</h3>
      <p className="text-[#7780A2] font-normal text-base">{desc}</p>
    </motion.div>
  );
}