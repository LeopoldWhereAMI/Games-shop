import type { ChangeEventHandler } from 'react';
import type React from 'react';

type MyCheckboxProps = {
  id: string;
  checked?: boolean;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  children: React.ReactNode;
};

export const MyCheckbox = ({
  id,
  checked,
  onChange,
  children,
}: MyCheckboxProps) => {
  return (
    <label className="group flex cursor-pointer items-center justify-between gap-3 text-sm">
      <div className="relative flex items-center">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-white/30 bg-white/10 transition-all outline-none checked:border-yellow-400 checked:bg-yellow-400 focus:ring-2 focus:ring-yellow-400/50"
        />
        {/* Иконка галочки (опционально для красоты) */}
        <svg
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute ml-0.5 h-3.5 w-3.5 text-blue-900 opacity-0 peer-checked:opacity-100"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <span className="text-white/80 transition-colors select-none group-hover:text-white">
        {children}
      </span>
    </label>
  );
};
