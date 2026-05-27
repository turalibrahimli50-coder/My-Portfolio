import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  TwitterIcon,
} from "./FooterIcons";
import { FOOTER_CONFIG } from "./footer.config";
export function FooterSocial() {
  return (
    <ul className="text-white flex items-center flex-wrap gap-3.5">
      {FOOTER_CONFIG.social.map(({ id, label, href }) => (
        <li key={id}>
          <a href={href} aria-label={label} className="hover:opacity-80 transition-opacity duration-200">
            {id === "twitter"   && <TwitterIcon />}
            {id === "instagram" && <InstagramIcon />}
            {id === "linkedin"  && <LinkedInIcon />}
            {id === "facebook"  && <FacebookIcon />}
          </a>
        </li>
      ))}
    </ul>
  );
}