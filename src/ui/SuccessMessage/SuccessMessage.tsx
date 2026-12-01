import { BackLink } from '../BackLink/BackLink';
import { PATHS } from '../../Routes/Paths';

type SuccessMessageProps = {
  email: string;
};

export const SuccessMessage = ({ email }: SuccessMessageProps) => {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-900 p-4">
      <div className="animate-in fade-in zoom-in w-full max-w-md space-y-6 rounded-3xl bg-white/10 p-8 text-center shadow-2xl backdrop-blur-xl duration-300">
        <h2 className="text-3xl font-extrabold text-white">Проверьте почту</h2>
        <p className="text-blue-100/70">Ссылка отправлена на {email}</p>
        <BackLink adress={PATHS.LOGIN}>Вернуться ко входу</BackLink>
      </div>
    </main>
  );
};
