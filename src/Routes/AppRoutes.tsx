import { Route, Routes } from 'react-router-dom';
import { MainPage } from '../pages/MainPage';
import { GamePage } from '../pages/GamePage';
import { FavoritesPage } from '../pages/FavoritesPage';
import { CartPage } from '../pages/CartPage';
import { AllSearchedGamesPage } from '../pages/AllSearchedGamesPage';
import { PATHS } from './Paths';
import { LoginPage } from '../pages/LoginPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { RegisterPage } from '../pages/RegisterPage';
import { Layout } from '../ui/Layouts/Layout';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path={PATHS.MAIN} element={<MainPage />} />
        <Route path={PATHS.GAME} element={<GamePage />} />
        <Route path={PATHS.FAVORITES} element={<FavoritesPage />} />
        <Route path={PATHS.CART} element={<CartPage />} />
        <Route path={PATHS.ALL} element={<AllSearchedGamesPage />} />
        <Route path={PATHS.LOGIN} element={<LoginPage />} />
        <Route path={PATHS.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
        <Route path={PATHS.REGISTER} element={<RegisterPage />} />
      </Route>
    </Routes>
  );
};
