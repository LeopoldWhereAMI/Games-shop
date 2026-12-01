import { SearchInput } from '../../ui/SearchInput/SearchInput';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';
import { useMemo } from 'react';
import { Logo } from '../../ui/Logo/Logo';
import { NavBar } from '../../ui/Navigation/NavBar';

export const Header = () => {
  const favorites = useSelector((state: RootState) => state.favorites.items);
  const cart = useSelector((state: RootState) => state.cart.items);

  const favoriteGamesLength = useMemo(
    () => Object.values(favorites).length,
    [favorites]
  );
  const cartLength = useMemo(() => Object.values(cart).length, [cart]);

  return (
    <header className="flex flex-col items-center justify-between gap-y-4 bg-linear-to-r from-blue-500 to-blue-400 p-8 text-amber-50 shadow-md lg:flex-row">
      <Logo />
      <SearchInput />
      <NavBar
        favoriteGamesLength={favoriteGamesLength}
        cartLength={cartLength}
      />
    </header>
  );
};
