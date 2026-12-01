import { type LucideIcon } from 'lucide-react';
import type React from 'react';

type GameInfoBadgeProps = {
  icon: LucideIcon;
  children: React.ReactNode;
  iconClassName?: string;
};

export const GameInfoBadge = ({
  icon: Icon,
  children,
  iconClassName = 'h-5 w-5 text-amber-300',
}: GameInfoBadgeProps) => {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-2">
      <Icon className={iconClassName} />
      <span className="text-gray-400">{children}</span>
    </div>
  );
};
