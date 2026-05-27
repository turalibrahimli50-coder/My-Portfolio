"use client";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import type { Project } from "@/types/project";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { PROJECTS } from "@/constants/projects";
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  }),
};
const VIEWPORT = { once: true, amount: 0.3 } as const;
const TAG_COLOR = "text-yellow-500";
function ProjectCard({
  tag,
  title,
  desc,
  technologies,
  projectUrl,
  imageSrc,
  imageAlt,
  index,
}: Project & { index: number }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={fadeUp}
      className="flex flex-wrap lg:flex-nowrap items-stretch border-2 border-gray-200"
    >
      <div className="order-2 p-5 sm:p-8 md:p-12 lg:flex-1 lg:order-1 min-w-0">
  <p className={`${TAG_COLOR} text-[22px] font-bold`}>{tag}</p>
  <Link
    href={projectUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="font-bold text-xl/normal sm:text-2xl/normal md:text-3xl/normal lg:text-[40px]/normal block mt-5 hover:opacity-70 transition-opacity duration-200 break-words"
  >
    {title}
  </Link>
  <p className="text-[#7780A2] mt-3 md:mt-5 break-words">{desc}</p>

  <div className="flex flex-wrap items-center gap-4 mt-5 md:mt-8">
    {technologies.map(({ src, alt }) => (
      <div
        key={alt}
        className="border-2 border-gray-200 h-14 w-14 rounded-full flex items-center justify-center shrink-0"
      >
        <Image src={src} alt={alt} width={28} height={28} />
      </div>
    ))}
  </div>

  <div className="inline-block mt-8">
    <Link
      href={projectUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2.5 py-3.5 text-sm font-semibold px-5 border-2 border-black duration-300 hover:bg-black hover:text-white"
    >
      View Project
      <ArrowIcon />
    </Link>
  </div>
</div>
      <div className="xl:max-w-[670px] lg:max-w-[400px] w-full lg:order-2 order-1">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={670}
          height={500}
          className="object-cover w-full h-full"
        />
      </div>
    </motion.div>
  );
}
export default function FourthWhite() {
  return (
    <section id="projects" className="py-16 md:py-24 scroll-mt-20 ">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          <SectionHeader
            badge="selected work"
            title="Showcasing My Remarkable Projects"
            desc="A selection of front-end projects I have built — from portfolios and dashboards to e-commerce and landing pages."
            titleColor="text-black"
            fadeUp={fadeUp}
            viewport={VIEWPORT}
          />
        </div>
        <div className="grid grid-cols-1 mt-14 gap-7">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.tag}
              {...project}
              index={i + 1}
            />
          ))}
        </div>
        <motion.div
          custom={4}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={fadeUp}
          className="text-center mt-10"
        >
          <Link
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 py-3.5 text-sm font-semibold px-8 bg-black text-white duration-300 hover:opacity-80 rounded-full"
          >
            View All Projects
            <ArrowIcon />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}