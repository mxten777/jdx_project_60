import React from "react";

type BrandInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function BrandInput({ label, ...props }: BrandInputProps) {
  return (
    <label className="block mb-2">
      {label && <span className="block mb-1 text-brand-dark font-semibold text-lg">{label}</span>}
      <input
        className="w-full border-2 border-brand-light rounded-lg px-4 py-3 text-lg focus:border-brand focus:ring-2 focus:ring-brand outline-none transition"
        {...props}
      />
    </label>
  );
}
