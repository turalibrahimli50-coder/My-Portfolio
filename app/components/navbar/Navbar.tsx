"use client";

import { useEffect, useRef, useState } from "react";
import { useNavbar } from "@/hooks/useNavbar";
import { NAV_LINKS } from "@/constants/navigation";
import NavLinkItem from "./NavLink";
import HamburgerButton from "./HamburgerButton";
import Logo from "./Logo";
import { cn } from "@/lib/utils";

const CONTACT_CONFIG = {
  email: "turalibrahimli50@gmail.com",
  emailSubject: "Let's Chat — from your portfolio",
  emailBody: "Hello Tural,\n\nI'd like to connect with you.\n\nBest regards,",
  whatsapp: "994558170224",
} as const;

function ChatDropdown({ onClose }: { onClose: () => void }) {
  const handleGmail = () => {
    const url = new URL("https://mail.google.com/mail/");
    url.searchParams.set("view", "cm");
    url.searchParams.set("to", CONTACT_CONFIG.email);
    url.searchParams.set("su", CONTACT_CONFIG.emailSubject);
    url.searchParams.set("body", CONTACT_CONFIG.emailBody);
    window.open(url.toString(), "_blank", "noopener,noreferrer");
    onClose();
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${CONTACT_CONFIG.whatsapp}`, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div className="absolute right-0 top-full mt-2 w-44 bg-white shadow-lg z-50 overflow-hidden">
      <button
        onClick={handleGmail}
        className="w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-black hover:bg-gray-100 transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M35 15L22.7266 23.75H17.2734L5 15L20 5L35 15Z" fill="#EA4335" opacity="0.8"/>
          <path d="M35.6938 13.9592L20.6938 3.95921C20.4883 3.82216 20.2469 3.74902 20 3.74902C19.7531 3.74902 19.5117 3.82216 19.3062 3.95921L4.30625 13.9592C4.13502 14.0735 3.75 14.794 3.75 14.9998V31.2498C3.75 32.6248 4.875 33.7498 6.25 33.7498H33.75C35.125 33.7498 36.25 32.6248 36.25 31.2498V14.9998C36.25 14.794 35.865 14.0735 35.6938 13.9592Z" fill="#EA4335"/>
        </svg>
        Gmail
      </button>
      <div className="h-px bg-gray-100" />
      <button
        onClick={handleWhatsApp}
        className="w-full flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-black hover:bg-gray-100 transition-colors"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" fill="#25D366"/>
        </svg>
        WhatsApp
      </button>
    </div>
  );
}

export default function Navbar() {
  const { isOpen, toggle, close } = useNavbar();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleResize = (e: MediaQueryListEvent) => { if (e.matches) close(); };
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, [close]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, close]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    if (!showDropdown) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showDropdown]);

  return (
    <header className="bg-[#050B17] w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between py-6" aria-label="Main navigation">
          <Logo />
          <ul className="hidden md:flex items-center gap-8 list-none capitalize" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <NavLinkItem link={link} className="text-lg font-bold" />
              </li>
            ))}
            <li className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowDropdown((prev) => !prev)}
                className="bg-white text-black px-4 py-2 hover:bg-gray-200 transition capitalize font-bold flex items-center gap-1.5"
                aria-haspopup="true"
                aria-expanded={showDropdown}
              >
                let&apos;s chat
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {showDropdown && <ChatDropdown onClose={() => setShowDropdown(false)} />}
            </li>
          </ul>
          <HamburgerButton isOpen={isOpen} onClick={toggle} />
        </nav>

        <div className={cn("md:hidden overflow-hidden transition-all duration-300 ease-in-out", isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0")} aria-hidden={!isOpen}>
          <ul className="flex flex-col gap-4 list-none pt-4 pb-2 border-t border-gray-700 mt-4 capitalize" role="list">
            {NAV_LINKS.map((link, index) => (
              <li key={link.label} className={cn("transform transition-all duration-300", isOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0")} style={{ transitionDelay: isOpen ? `${index * 50}ms` : "0ms" }}>
                <NavLinkItem link={link} className="text-lg font-semibold" onClick={close} />
              </li>
            ))}
            <li className={cn("transform transition-all duration-300 flex flex-col gap-2", isOpen ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0")} style={{ transitionDelay: isOpen ? `${NAV_LINKS.length * 50}ms` : "0ms" }}>
              <button
                onClick={() => { window.open(`https://mail.google.com/mail/?view=cm&to=${CONTACT_CONFIG.email}&su=${encodeURIComponent(CONTACT_CONFIG.emailSubject)}`, "_blank", "noopener,noreferrer"); close(); }}
                className="bg-white text-black px-4 py-2 hover:bg-gray-200 transition capitalize font-semibold text-left"
              >
                Send via Gmail
              </button>
              <button
                onClick={() => { window.open(`https://wa.me/${CONTACT_CONFIG.whatsapp}`, "_blank", "noopener,noreferrer"); close(); }}
                className="bg-[#25D366] text-white px-4 py-2 hover:opacity-90 transition capitalize font-semibold text-left"
              >
                Send via WhatsApp
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}