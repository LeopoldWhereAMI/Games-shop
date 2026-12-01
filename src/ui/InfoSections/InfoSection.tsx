import type { LucideIcon } from 'lucide-react';
import React from 'react';

type InfoSectionProps = {
  title: string;
  children: React.ReactNode;
  icon?: LucideIcon;
};

export const InfoSection = ({
  title,
  children,
  icon: Icon,
}: InfoSectionProps) => {
  return (
    <div className="mb-6">
      <h2 className="mb-2 flex items-center gap-2 text-xl font-semibold text-amber-300">
        {Icon && <Icon className="h-5 w-5" />}
        {title}
      </h2>
      {children}
    </div>
  );
};
