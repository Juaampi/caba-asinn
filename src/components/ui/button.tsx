import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  href?: string;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "bg-brand-blue text-white hover:bg-[#0057b8] shadow-[0_18px_40px_rgba(0,108,228,0.22)]",
  secondary:
    "bg-white text-foreground ring-1 ring-line hover:border-brand-blue hover:text-brand-blue",
  ghost: "bg-transparent text-foreground hover:bg-white/60",
};

export function Button({
  className,
  href,
  variant = "primary",
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-200",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {props.children}
      </Link>
    );
  }

  return <button className={classes} {...props} />;
}
