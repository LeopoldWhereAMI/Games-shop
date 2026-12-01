import { Eye, EyeOff } from 'lucide-react';
import type { MouseEvent } from 'react';

type PasswordToggleBtnProps = {
  showPassword: boolean;
  onClick: (e: MouseEvent<HTMLButtonElement>) => void;
};

export const PasswordToggleBtn = ({
  showPassword,
  onClick,
}: PasswordToggleBtnProps) => {
  return (
    <button
      type="button"
      title={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
      aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}
      onClick={onClick}
      className="absolute right-3 cursor-pointer p-2 text-white/50 transition-colors hover:text-yellow-400 focus:outline-none"
    >
      {showPassword ? (
        <Eye size={20} strokeWidth={2.5} />
      ) : (
        <EyeOff size={20} strokeWidth={2.5} />
      )}
    </button>
  );
};
