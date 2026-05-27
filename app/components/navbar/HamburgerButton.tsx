import { cn } from "@/lib/utils";

interface HamburgerButtonProps {
  isOpen: boolean;
  onClick: () => void;
}

export default function HamburgerButton({ isOpen, onClick }: HamburgerButtonProps) {
  return (
    <button
      className="md:hidden flex flex-col gap-1.5 p-2"
      onClick={onClick}
      aria-label={isOpen ? "Menyunu bağla" : "Menyunu aç"}
      aria-expanded={isOpen}
    >
      <span className={cn("block w-6 h-0.5 bg-white transition-all duration-300", isOpen && "rotate-45 translate-y-2")} />
      <span className={cn("block w-6 h-0.5 bg-white transition-all duration-300", isOpen && "opacity-0")} />
      <span className={cn("block w-6 h-0.5 bg-white transition-all duration-300", isOpen && "-rotate-45 -translate-y-2")} />
    </button>
  );
}