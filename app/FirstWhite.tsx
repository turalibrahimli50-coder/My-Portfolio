
"use client";
import Image from "next/image";
import { useHero } from "@/hooks/useHero";
import { HireIcon, CVIcon } from "@/app/components/icons";
import { STATS } from "@/constants/hero";
export default function FirstWhite() {
  const {
    handleHireMe,
    handleDownloadCV,
    isDownloading,
    downloadError,
  } = useHero();
  return (
    <section className="w-full bg-white">
      <div className="flex min-h-[750px] w-full flex-wrap items-stretch">
        <div
          className="w-full lg:w-7/12 flex justify-center lg:justify-start items-center"
          style={{ padding: "clamp(1rem, 5vw, 8rem) clamp(1rem, 4vw, 8rem)" }}
        >
          <div className="w-full text-left">
            <div className="mb-6 inline-flex bg-[#FFF6E4] text-[#FFC41F] px-[0.625rem] py-[0.625rem] text-lg font-semibold">
              <span>Hi! I&apos;m Tural Ibrahimli</span>
            </div>
            <h1
              className="font-bold leading-tight mb-6 text-gray-900"
              style={{ fontSize: "clamp(1.5rem, 4vw, 3.75rem)" }}
            >
              Freelance Front-End Developer
            </h1>
            <p
              className="leading-7 mb-8 font-light text-[#777FA1] max-w-[571px]"
              style={{ fontSize: "clamp(0.875rem, 1.4vw, 1.125rem)" }}
            >
              I specialize in crafting modern and responsive user interfaces.
              With a strong focus on detail, I aim to deliver smooth and
              accessible web experiences that work across all devices and browsers.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <button
                onClick={handleHireMe}
                className="flex items-center gap-2 justify-center text-white bg-[#9A4FF5] py-4 px-7 font-semibold text-base"
                aria-label="Hire me — opens Gmail compose"
              >
                <HireIcon />
                Hire me
              </button>
              <button
                onClick={handleDownloadCV}
                disabled={isDownloading}
                className="flex items-center gap-2 justify-center bg-transparent py-4 px-7 font-semibold text-base border-2 border-[rgba(119,128,161,0.12)] disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Download CV as PDF"
              >
                <CVIcon />
                {isDownloading ? "Yüklənir..." : "Download CV"}
              </button>
              {downloadError && (
                <p className="w-full text-red-500 text-sm mt-1" role="alert">
                  {downloadError}
                </p>
              )}
            </div>
            <div
              className="flex flex-wrap justify-start items-start w-full"
              style={{ gap: "clamp(0.5rem, 3vw, 2rem)" }}
              role="list"
              aria-label="Statistics"
            >
              {STATS.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col justify-center items-center gap-3 w-fit p-0 max-[450px]:min-w-[calc(50%-8px)]"
                  role="listitem"
                >
                  <span className="text-2xl font-semibold text-black">{value}</span>
                  <p className="text-base font-light text-gray-500">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full lg:w-5/12 self-stretch flex px-4 lg:px-0">
          <div className="relative w-full h-[400px] lg:h-auto min-h-[580px] lg:min-h-full">
            <Image
              src="/myphoto2.jpeg"
              alt="Tural Ibrahimli — Freelance Front-End Developer"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
      <div className="w-full h-px bg-gray-300" role="separator" />
    </section>
  );
}