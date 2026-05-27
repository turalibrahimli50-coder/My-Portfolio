export interface NavLink {
  label: string;
  href: string;
  active: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { label: "about me", href: "#about", active: false },
  { label: "services", href: "#services", active: false },
  { label: "portfolio", href: "#portfolio", active: false },
  { label: "projects", href: "#projects", active: false },
];