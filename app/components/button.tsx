import type { ButtonHTMLAttributes } from "react";
import { Link, type LinkProps } from "react-router";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "danger";
}

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-6 py-2.5 text-sm font-bold rounded-lg transition-all duration-200 ease-in-out focus:outline-none active:scale-95 shadow-sm cursor-pointer";

  const variants = {
    primary: "bg-primary-600 text-text-50 hover:bg-primary-700 focus:ring-primary-500",
    secondary: "bg-background-200 text-text-900 hover:bg-background-300 focus:ring-background-400",
    accent: "bg-accent-600 text-text-50 hover:bg-accent-700 focus:ring-accent-500",
    danger: "bg-red-700 text-white hover:bg-red-800 focus:ring-red-600",
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </ button>
  );
}

interface ButtonLinkProps extends Omit<LinkProps, "to"> {
  dst: string;
  variant?: "primary" | "secondary" | "accent" | "danger";
}

export function ButtonLink({
  dst,
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <Button variant={variant} className={className}>
      <Link
        to={dst}
        {...props}
      >
        {children}
      </Link>
    </Button>
  )
}

interface ExternalButtonLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "accent" | "danger";
}

export function ExternalButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
  ...props
}: ExternalButtonLinkProps) {
  return (
    <Button variant={variant} className={className}>
      <a
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        {...props}
      >
        {children}
      </a>
    </Button>
  );
}
