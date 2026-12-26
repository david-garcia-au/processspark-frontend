import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { SiteLink } from "@/components/site-link";

type MarketingButtonProps = {
  href: string;
  children: ReactNode;
  tone?: "light" | "dark";
  variant?: "primary" | "secondary";
  arrow?: boolean;
};

export function MarketingButton({
  href, children, tone = "dark", variant = "primary", arrow = variant === "primary",
}: MarketingButtonProps) {
  return (
    <SiteLink href={href} className="marketing-button" data-tone={tone} data-variant={variant}>
      <span>{children}</span>
      {arrow && <ArrowUpRight size={18} aria-hidden="true" />}
    </SiteLink>
  );
}

export function MarketingActions({ children, align = "start", stack = false, className = "" }: {
  children: ReactNode;
  align?: "start" | "center";
  stack?: boolean;
  className?: string;
}) {
  return <div className={`marketing-actions ${className}`} data-align={align} data-stack={stack}>{children}</div>;
}
