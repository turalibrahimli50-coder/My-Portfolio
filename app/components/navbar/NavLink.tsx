"use client";

import { cn } from "@/lib/utils";
import type { NavLink } from "@/constants/navigation";

interface NavLinkProps {
  link: NavLink;
  className?: string;
  onClick?: () => void;
}

export default function NavLinkItem({ link, className, onClick }: NavLinkProps) {
  return (
    <a href={link.href} onClick={onClick} className={cn("transition-colors hover:text-gray-300", link.active ? "text-[#9A4FF5]" : "text-white", className)}>
      {link.label}
    </a>
  );
}