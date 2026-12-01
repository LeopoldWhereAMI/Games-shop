import { useState } from 'react';
import { PATHS } from '../Routes/Paths';
import { BackLink } from '../ui/BackLink/BackLink';
import { ForgotPasswordForm } from '../features/auth/ForgotPasswordForm';
import { SuccessMessage } from '../ui/SuccessMessage/SuccessMessage';

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmited] = useState(false);

  if (isSubmitted) {
    return <SuccessMessage email={email} />;
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-slate-900 p-4">
      <div className="absolute top-8 left-8 z-10">
        <BackLink adress={PATHS.LOGIN}>Вернуться назад</BackLink>
      </div>

      <ForgotPasswordForm
        setIsSubmited={setIsSubmited}
        setEmail={setEmail}
        email={email}
      />
    </main>
  );
};
