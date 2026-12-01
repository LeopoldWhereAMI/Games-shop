export const validateLogin = (name: string, value: string): string => {
  switch (name) {
    case 'email':
      if (!value) return 'Email обязателен';
      if (value.length < 6) return 'Минимум 6 символов';
      if (!value.includes('@')) return 'Неверный формат почты';
      return '';

    case 'password':
      if (!value) return 'Пароль обязателен';
      if (value.length < 6) return 'Минимум 6 символов';
      if (/[а-яА-Я]/.test(value)) return 'Используйте английскую раскладку';
      if (!/[A-Z]/.test(value)) return 'Нужна хотя бы одна заглавная буква';
      if (!/\d/.test(value)) return 'Добавьте хотя бы одну цифру';
      return '';

    default:
      return '';
  }
};

export const validateRegister = (
  name: string,
  value: string,
  values: Record<string, string>
): string => {
  const basicError = validateLogin(name, value);
  if (basicError) return basicError;

  switch (name) {
    case 'passwordConfirm':
      if (!value) return 'Подтвердите пароль';
      if (value !== values.password) return 'Пароли не совпадают';
      return '';
    default:
      return '';
  }
};
