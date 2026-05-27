"use client";

import { EmailIcon, LocationIcon, PhoneIcon } from "./FooterIcons";
import { FOOTER_CONFIG } from "./footer.config";
import { openGmailCompose, openLinkedIn, openWhatsApp } from "@/lib/contact";
type ContactItemProps = {
  icon: React.ReactNode;
  onClick: () => void;
  ariaLabel: string;
  subtitle: string;
  value: string;
};
function ContactItem({ icon, onClick, ariaLabel, subtitle, value }: ContactItemProps) {
  return (
    <button
      onClick={onClick}
      className="text-white text-left hover:opacity-80 transition-opacity duration-200"
      aria-label={ariaLabel}
    >
      <span>{icon}</span>
      <div className="mt-7">
        <p className="text-sm text-white/80">{subtitle}</p>
        <p className="mt-3 text-lg font-semibold">{value}</p>
      </div>
    </button>
  );
}
export function FooterContact() {
  const { contact } = FOOTER_CONFIG;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      <ContactItem
        icon={<PhoneIcon />}
        onClick={openWhatsApp}
        ariaLabel="Open WhatsApp"
        subtitle="Available from 7am to 10pm."
        value={contact.phoneDisplay}
      />
      <ContactItem
        icon={<EmailIcon />}
        onClick={openGmailCompose}
        ariaLabel="Send Email"
        subtitle="Our friendly team is there to help."
        value={contact.email}
      />
      <ContactItem
        icon={<LocationIcon />}
        onClick={openLinkedIn}
        ariaLabel="Open LinkedIn"
        subtitle="Got a project in mind? Let's connect."
        value="Available for remote opportunities worldwide."
      />
    </div>
  );
}