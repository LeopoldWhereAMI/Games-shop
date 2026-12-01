import { useState, type ChangeEvent } from 'react';

export const useForm = <T extends Record<string, string>>(
  initialValues: T,
  validateFunc: (name: string, value: string, allValues: T) => string
) => {
  const [values, setValues] = useState<T>(initialValues);

  const initialErrors = Object.fromEntries(
    Object.keys(initialValues).map((key) => [key, ''])
  ) as Record<keyof T, string>;
  const [errors, setErrors] = useState<Record<keyof T, string>>(initialErrors);

  const hasErrors = Object.values(errors).some((error) => error !== '');
  const isFormEmpty = Object.values(values).some((value) => value === '');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => {
      const newValues = { ...prev, [name]: value };

      if (errors[name as keyof T]) {
        const error = validateFunc(name, value, newValues);
        setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
      }
      return newValues;
    });
  };

  // 3. Обработчик потери фокуса: полная проверка поля
  const handleBlur = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const error = validateFunc(name, value, values);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // Функция для проверки всей формы сразу
  const validateAll = (): boolean => {
    const newErrors = Object.fromEntries(
      Object.entries(values).map(([name, value]) => [
        name,
        validateFunc(name, value, values),
      ])
    ) as Record<keyof T, string>;

    setErrors(newErrors);

    return Object.values(newErrors).every((error) => error === '');
  };

  return {
    values,
    setValues,
    errors,
    handleChange,
    handleBlur,
    validateAll,
    isInvalid: hasErrors || isFormEmpty,
  };
};
