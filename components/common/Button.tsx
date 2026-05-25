import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

type BaseButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

type ButtonAsButtonProps = BaseButtonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type ButtonAsLinkProps = BaseButtonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button({ children, className, variant = "primary", ...props }: ButtonProps) {
  const variants = {
    primary: "border-cyan-300/30 bg-cyan-400/15 text-cyan-100 hover:bg-cyan-400/25",
    secondary: "border-slate-500/20 bg-slate-900/50 text-slate-200 hover:bg-slate-800/80",
    danger: "border-rose-400/30 bg-rose-500/15 text-rose-100 hover:bg-rose-500/25",
    ghost: "border-transparent bg-transparent text-slate-300 hover:bg-slate-900/70 hover:text-white"
  };

  const buttonClassName = cn(
    "inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300/40 disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    className
  );

  if ("href" in props && props.href) {
    const { href, ...linkProps } = props as ButtonAsLinkProps;

    return (
      <Link href={href} className={buttonClassName} {...linkProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButtonProps;

  return (
    <button className={buttonClassName} {...buttonProps}>
      {children}
    </button>
  );
}
