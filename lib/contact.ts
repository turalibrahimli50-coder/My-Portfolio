import { FOOTER_CONFIG } from "@/components/footer/footer.config";

const { contact } = FOOTER_CONFIG;

export function openGmailCompose(): void {
  const url = new URL("https://mail.google.com/mail/");
  url.searchParams.set("view", "cm");
  url.searchParams.set("to", contact.email);
  url.searchParams.set("su", contact.emailSubject);
  url.searchParams.set("body", contact.emailBody);
  window.open(url.toString(), "_blank", "noopener,noreferrer");
}

export function openWhatsApp(): void {
  window.open(
    `https://wa.me/${contact.phone}`,
    "_blank",
    "noopener,noreferrer"
  );
}

export function openLinkedIn(): void {
  window.open(contact.linkedin, "_blank", "noopener,noreferrer");
}