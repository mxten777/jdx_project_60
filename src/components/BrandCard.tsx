import React from "react";

type BrandCardProps = {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
};

export default function BrandCard({ title, children, icon }: BrandCardProps) {
  return (
    <div className="bg-brand-surface rounded-2xl shadow-lg p-6 mb-4">
      <div className="flex items-center gap-2 mb-2 text-xl font-bold text-brand-dark">
        {icon}
        {title}
      </div>
      <div className="text-gray-700 text-lg">{children}</div>
    </div>
  );
}
