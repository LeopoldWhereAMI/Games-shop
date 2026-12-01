import type { ButtonHTMLAttributes, ReactNode } from 'react';

type MyButtonProps = {
  btnIcon: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export const PaginationButton = ({
  btnIcon,
  className = '',
  ...rest
}: MyButtonProps) => {
  return (
    <button
      type="button"
      className={`cursor-pointer rounded-full bg-gray-800 p-1.5 text-amber-300 transition-colors hover:bg-amber-300 hover:text-black disabled:cursor-not-allowed disabled:opacity-50 ${className} `}
      {...rest}
    >
      {btnIcon}
    </button>
  );
};
