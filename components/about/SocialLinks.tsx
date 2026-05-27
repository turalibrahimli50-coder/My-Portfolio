import Image from "next/image";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/constants/about";
export default function SocialLinks() {
  return (
    <div>
      <p className="text-[#7780A2] font-medium text-base">Social Media</p>
      <div className="flex gap-2 flex-wrap mt-2.5">
        {SOCIAL_LINKS.map(({ href, src, alt }) => (
          <Link
            key={alt}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${alt} profile`}
          >
            <Image
              src={src}
              alt={alt}
              width={24}
              height={24}
              className="hover:opacity-70 transition-opacity duration-200"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}