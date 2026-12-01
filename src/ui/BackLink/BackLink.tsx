import { Link } from 'react-router-dom';
import { MoveLeft } from 'lucide-react';
import type React from 'react';

type BackLinkProps = {
  className?: string;
  adress?: string;
  children?: React.ReactNode;
};

export const BackLink = ({
  className = '',
  adress = '/',
  children = 'Назад к играм',
}: BackLinkProps) => {
  return (
    <div className={`mb-3 md:mb-8 ${className}`}>
      <Link
        to={adress}
        className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 font-medium text-amber-300 backdrop-blur-sm transition-all duration-300 hover:border-amber-400/30 hover:bg-amber-400/10 hover:text-amber-400 focus:ring-2 focus:ring-amber-400/50 focus:outline-none active:scale-95 md:gap-3 md:px-4 md:py-2"
      >
        <MoveLeft
          size={20}
          className="transition-transform duration-300 group-hover:-translate-x-1.5"
        />
        <span className="relative text-xs md:text-base">
          {children}

          {/* Декоративная линия под текстом */}
          <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-amber-400 transition-all duration-300 group-hover:w-full" />
        </span>
      </Link>
    </div>
  );
};
