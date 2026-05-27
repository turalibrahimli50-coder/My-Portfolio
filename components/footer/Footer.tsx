"use client";

import Image from "next/image";
import { FooterContact } from "./FooterContact";
import { FooterSocial } from "./FooterSocial";
import { FOOTER_CONFIG } from "./footer.config";
import { openGmailCompose } from "@/lib/contact";
import { ArrowIcon } from "./FooterIcons";

export function Footer() {
  return (
    <footer className="bg-[#050B17] w-full pt-16">
      <div className="container mx-auto px-4">
        <div className="grid items-center grid-cols-1 md:grid-cols-2 gap-7">
          <div className="flex flex-col justify-start items-start">
            <h3 className="font-bold text-3xl/normal lg:text-[40px]/normal max-w-xl text-white">
              Have a project in mind? Let&apos;s get to work.
            </h3>
            <div className="inline-block mt-8 md:mt-14">
              <button
                onClick={openGmailCompose}
                className="inline-flex items-center gap-2.5 px-6 py-3 font-semibold bg-[#9A4FF5] text-white transition-opacity hover:opacity-90"
                aria-label="Say Hello — opens Gmail compose"
              >
                Say Hello
                <ArrowIcon />
              </button>
            </div>
          </div>
          <div className="flex justify-center items-center">
            <Image
              src={FOOTER_CONFIG.images.contactCartoon}
              alt="Contact illustration"
              width={400}
              height={400}
            />
          </div>
        </div>
      </div>

      <div
        className="w-full bg-cover bg-center bg-no-repeat pt-24 pb-5 mt-16"
        style={{
          backgroundImage: "url('/footer-bg.svg')",
        }}
      >
        <div className="container mx-auto px-4">
          <FooterContact />

          <div className="mt-12 h-px bg-white/[12%]" />

          <div className="flex flex-col items-center pt-5 md:flex-row md:justify-between gap-7">
            <p className="text-sm text-white">{FOOTER_CONFIG.copyright}</p>
            <FooterSocial />
          </div>
        </div>
      </div>
    </footer>
  );
}