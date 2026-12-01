import { BackLink } from '../ui/BackLink/BackLink';
import { RegisterForm } from '../features/auth/RegisterForm';
import { AppContainer } from '../ui/Container/AppContainer';

export const RegisterPage = () => {
  return (
    <main>
      <div className="mt-0 flex flex-col justify-between sm:mt-8 sm:flex-row sm:items-center">
        <div className="mt-4 flex-1 sm:mt-0">
          <BackLink />
        </div>
        <h1 className="xs:mb-8 sm-md:text-3xl mb-4 flex-none text-center text-2xl font-bold text-gray-300 md:text-4xl">
          Страница входа
        </h1>
        <div className="flex-1"></div>
      </div>
      <AppContainer className="flex items-center justify-center">
        <RegisterForm />
      </AppContainer>
    </main>
  );
};
