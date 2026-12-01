import { useState, type FormEvent } from 'react';
import { FormLayout } from '../../ui/Layouts/FormLayout';
import { InputField } from '../../ui/InputField/InputField';
import { MyCheckbox } from '../../ui/MyCheckbox/MyCheckbox';
import { useForm } from '../../hooks/useForm';
import { validateRegister } from './utils/validation';

export const RegisterForm = () => {
  const [isAgreed, setIsAgreed] = useState(false);
  const {
    values,
    setValues,
    errors,
    handleChange,
    handleBlur,
    validateAll,
    isInvalid,
  } = useForm(
    { email: '', password: '', passwordConfirm: '' },
    validateRegister
  );

  const isDisabled = isInvalid || !isAgreed;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (validateAll() && isAgreed) {
      console.log('Регистрация прошла успешно!', values);
      setValues({ email: '', password: '', passwordConfirm: '' });
      setIsAgreed(false);
    } else {
      console.log('В форме есть ошибки, отправка невозможна');
    }
  };

  return (
    <FormLayout
      title="Регистрация"
      subtitle="Пожалуйста, введите ваши данные"
      onSubmit={onSubmit}
    >
      <div className="space-y-5">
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
        <InputField
          id="passwordConfirm"
          name="passwordConfirm"
          type="password"
          value={values.passwordConfirm}
          error={errors.passwordConfirm}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="••••••••"
          label="passwordConfirm"
        >
          Подтверждение пароля
        </InputField>

        <MyCheckbox
          id="confirm"
          checked={isAgreed}
          onChange={(e) => setIsAgreed(e.target.checked)}
        >
          Я согласен с условиями использования
        </MyCheckbox>
      </div>
      <button type="submit" disabled={isDisabled} className="form-submit-btn">
        Зарегистрироваться
      </button>
    </FormLayout>
  );
};
