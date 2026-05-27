import { cn } from "@/lib/utils";
import type { InfoItem } from "@/types/about";

interface InfoItemProps extends InfoItem {
  className?: string;
}

export default function InfoItem({ label, value, className }: InfoItemProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <p className={cn("text-[#7780A2] font-medium text-base")}>
        {label}
      </p>
      <p className={cn("font-semibold text-base mt-2.5")}>
        {value}
      </p>
    </div>
  );
}