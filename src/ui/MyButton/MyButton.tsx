import type { ButtonHTMLAttributes, ReactNode } from 'react';

type MyButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export const MyButton = ({
  type = 'button',
  children,
  className = '',
  ...props
}: MyButtonProps) => {
  return (
    <button
      type={type}
      {...props}
      className={`w-full cursor-pointer rounded-md bg-yellow-400 p-2 font-semibold text-black shadow-sm transition-colors duration-200 hover:bg-yellow-500 ${className}`}
    >
      {children}
    </button>
  );
};
