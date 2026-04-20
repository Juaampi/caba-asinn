import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[#d7af4f]/35 bg-[#fff6dc] px-3 py-1 text-[11px] font-bold tracking-[0.14em] uppercase text-[#7a5a12]",
        className,
      )}
    >
      {children}
    </span>
  );
}
