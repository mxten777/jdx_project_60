import React from "react";

type BrandButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "disabled";
  children: React.ReactNode;
};

export default function BrandButton({ variant = "primary", children, ...props }: BrandButtonProps) {
  let base = "rounded-lg px-6 py-3 text-lg font-bold transition focus:outline-none focus:ring-2 focus:ring-brand";
  let style =
    variant === "primary"
      ? "bg-brand text-white hover:bg-brand-dark"
      : variant === "secondary"
      ? "bg-brand-light text-brand-dark hover:bg-brand text-white"
      : "bg-gray-300 text-gray-400 cursor-not-allowed";
  return (
    <button className={`${base} ${style}`} disabled={variant === "disabled"} {...props}>
      {children}
    </button>
  );
}
