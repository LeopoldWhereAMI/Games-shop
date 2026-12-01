import {
  useState,
  type ChangeEvent,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from 'react';

import { FormLayout } from '../../ui/Layouts/FormLayout';
import { InputField } from '../../ui/InputField/InputField';

type ForgotPassworFormProps = {
  setIsSubmited: Dispatch<SetStateAction<boolean>>;
  setEmail: Dispatch<SetStateAction<string>>;
  email: string;
};

export const ForgotPasswordForm = ({
  setIsSubmited,
  setEmail,
  email,
}: ForgotPassworFormProps) => {
  const [error, setError] = useState('');

  const validate = (value: string): string => {
    if (!value) {
      return 'Email обязателен';
    }
    if (value.length < 6) {
      return 'Минимум 6 символов';
    }
    if (!value.includes('@')) {
      return 'Неверный формат почты';
    }
    return '';
  };

  const handleBlur = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const errorText = validate(value);
    setError(errorText);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);

    if (error) {
      const newError = validate(value);
      setError(newError);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();

    const finalError = validate(email);

    if (finalError) {
      setError(finalError);
      return;
    }

    console.log('Запрос отправлен:', email);
    setIsSubmited(true);
  };
  return (
    <FormLayout
      title="Восстановление"
      subtitle="Мы отправим инструкции на вашу почту"
      onSubmit={onSubmit}
    >
      <div className="space-y-5">
        <InputField
          id="email"
          name="email"
          type="email"
          value={email}
          error={error}
          onChange={handleChange}
          onBlur={handleBlur}
          label="email"
        >
          Электронная почта
        </InputField>

        <button
          type="submit"
          className="w-full cursor-pointer rounded-xl bg-yellow-400 px-6 py-4 font-black tracking-widest text-blue-900 uppercase shadow-lg shadow-yellow-900/20 transition-all hover:scale-[1.02] hover:bg-yellow-300 active:scale-95"
        >
          Отправить
        </button>
      </div>
    </FormLayout>
  );
};
