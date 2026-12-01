import { useState, type FormEvent } from 'react';
import { MyCheckbox } from '../../ui/MyCheckbox/MyCheckbox';
import { Link } from 'react-router-dom';
import { PATHS } from '../../Routes/Paths';
import { FormLayout } from '../../ui/Layouts/FormLayout';
import { useForm } from '../../hooks/useForm';
import { InputField } from '../../ui/InputField/InputField';
import { validateLogin } from './utils/validation';

export const LoginForm = () => {
  const [rememberMe, setRememberMe] = useState(false);
  const {
    values,
    setValues,
    errors,
    handleChange,
    handleBlur,
    validateAll,
    isInvalid,
  } = useForm(
    {
      email: '',
      password: '',
    },
    validateLogin
  );

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validateAll()) {
      console.log('Форма отправлена успешно!', values);
      setValues({ email: '', password: '' });
      setRememberMe(false);
    }
  };

  return (
    <FormLayout
      title="Вход на сайт"
      subtitle="Пожалуйста, введите ваши данные"
      onSubmit={onSubmit}
    >
      <div className="xs:space-y-5 space-y-1.5">
        <InputField
          id="email"
          name="email"
          type="email"
          value={values.email}
          error={errors.email}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="example@mail.com"
          label="email"
        >
          Электронная почта
        </InputField>

        <InputField
          id="password"
          name="password"
          type="password"
          value={values.password}
          error={errors.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="••••••••"
          label="password"
        >
          Пароль
        </InputField>

        <div className="flex w-full items-center justify-between py-1">
          <MyCheckbox
            id="rememberMe"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          >
            Запомнить меня
          </MyCheckbox>
          <Link
            to={PATHS.FORGOT_PASSWORD}
            className="cursor-pointer border-b border-yellow-300/30 text-xs text-yellow-300 transition-colors hover:text-yellow-200"
          >
            Забыли пароль?
          </Link>
        </div>
      </div>

      <button type="submit" disabled={isInvalid} className="form-submit-btn">
        Войти
      </button>
      <div className="xs:mt-6 mt-0 text-center text-sm text-white/80">
        <span>Впервые у нас? </span>
        <Link
          to={PATHS.REGISTER}
          className="border-b border-yellow-300/30 font-bold text-yellow-300 transition-colors hover:text-yellow-200"
        >
          Зарегистрироваться
        </Link>
      </div>
    </FormLayout>
  );
};
