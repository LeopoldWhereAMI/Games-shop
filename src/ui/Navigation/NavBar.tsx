import { Heart, ShoppingCart, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PATHS } from '../../Routes/Paths';

type NavBarProps = {
  favoriteGamesLength: number;
  cartLength: number;
};

export const NavBar = ({ favoriteGamesLength, cartLength }: NavBarProps) => {
  return (
    <nav className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-1.5 shadow-xl backdrop-blur-md max-sm:gap-1 max-sm:p-1">
      {/* Избранное */}
      <Link
        to={PATHS.FAVORITES}
        className="group relative flex w-20 flex-col items-center justify-center rounded-xl py-2 transition-all duration-300 hover:bg-white/10"
      >
        <div className="relative">
          <Heart
            size={22}
            className="text-blue-100 transition-all duration-300 group-hover:scale-110 group-hover:fill-red-400/20 group-hover:text-red-400"
          />
          {favoriteGamesLength > 0 && (
            <span className="animate-in zoom-in absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-black text-white shadow-lg shadow-red-500/40">
              {favoriteGamesLength}
            </span>
          )}
        </div>
        <span className="mt-1 text-[10px] font-bold tracking-wider uppercase opacity-70 transition-all duration-300 group-hover:text-red-400 group-hover:opacity-100">
          Избранное
        </span>
      </Link>

      {/* Корзина */}
      <Link
        to={PATHS.CART}
        className="group relative flex w-20 flex-col items-center justify-center rounded-xl py-2 transition-all duration-300 hover:bg-white/10"
      >
        <div className="relative">
          <ShoppingCart
            size={22}
            className="text-blue-100 transition-all duration-300 group-hover:scale-110 group-hover:text-green-400"
          />
          {cartLength > 0 && (
            <span className="animate-in zoom-in absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-green-500 text-[10px] font-black text-white shadow-lg shadow-green-500/40">
              {cartLength}
            </span>
          )}
        </div>
        <span className="mt-1 text-[10px] font-bold tracking-wider uppercase opacity-70 transition-all duration-300 group-hover:text-green-400 group-hover:opacity-100">
          Корзина
        </span>
      </Link>

      {/* Разделитель (визуальный бонус) */}
      <div className="mx-1 h-8 w-px bg-white/20" />

      {/* Профиль */}
      <Link
        to={PATHS.LOGIN}
        className="group flex w-20 flex-col items-center justify-center rounded-xl py-2 transition-all duration-300 hover:bg-white/10"
      >
        <User
          size={22}
          className="text-blue-100 transition-all duration-300 group-hover:scale-110 group-hover:text-amber-400"
        />
        <span className="mt-1 text-[10px] font-bold tracking-wider uppercase opacity-70 transition-all duration-300 group-hover:text-amber-400 group-hover:opacity-100">
          Войти
        </span>
      </Link>
    </nav>
  );
};
