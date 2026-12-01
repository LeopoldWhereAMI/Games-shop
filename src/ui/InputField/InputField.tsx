import type React from 'react';
import { useState, type ChangeEvent } from 'react';
import { PasswordToggleBtn } from '../../ui/PasswordToggleBtn/PasswordToggleBtn';
import { FieldError } from './FieldError';

type InputFieldProps = {
  id: string;
  label: string;
  name: string;
  type: string;
  value: string;
  error?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onBlur: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  children: React.ReactNode;
};

export const InputField = ({
  id,
  name,
  type,
  value,
  error,
  onChange,
  onBlur,
  placeholder,
  children,
}: InputFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const currentType = type === 'password' && showPassword ? 'text' : type;
  const hasError = Boolean(error);
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className={`ml-1 text-xs font-bold tracking-wider uppercase transition-colors ${
          hasError ? 'text-red-400' : 'text-blue-100/80'
        }`}
      >
        {children}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          name={name}
          type={currentType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={isPassword ? 'current-password' : name}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={`xs:p-3.5 w-full rounded-xl border p-2 text-white backdrop-blur-md transition-all outline-none ${
            hasError
              ? 'border-red-400 bg-red-400/10 focus:border-red-400 focus:ring-4 focus:ring-red-400/20'
              : 'border-white/20 bg-white/10 focus:border-yellow-400/50 focus:bg-white/20 focus:ring-4 focus:ring-yellow-400/20'
          } placeholder-white/50`}
        />
        {isPassword && (
          <PasswordToggleBtn
            showPassword={showPassword}
            onClick={(e) => {
              e.preventDefault();
              setShowPassword((prev) => !prev);
            }}
          />
        )}
      </div>
      <div
        id={errorId}
        aria-live="polite"
        role="alert"
        className="xs:mb-0 mb-3"
      >
        <FieldError message={error} />
      </div>
    </div>
  );
};
