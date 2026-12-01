import { Trash } from 'lucide-react';
import { GameItem } from '../components/GameItem/GameItem';
import { useGameActions } from '../hooks/useGameActions';
import { BackLink } from '../ui/BackLink/BackLink';
import { AppContainer } from '../ui/Container/AppContainer';

export const FavoritesPage = () => {
  const { favorites, deleteFavorite, handleToggleCartItem, cart } =
    useGameActions();

  const favoriteGames = Object.values(favorites);

  if (favoriteGames.length === 0) {
    return (
      <div className="mt-10 text-center text-amber-50">
        У вас нет избранных игр
      </div>
    );
  }

  return (
    <main className="text-amber-50">
      <h1 className="xs:mb-8 xs:text-4xl mb-4 text-center text-2xl">
        Список избранных игр
      </h1>
      <AppContainer>
        <BackLink />
        {/* <ul className="flex flex-wrap justify-center gap-5"> */}
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] justify-items-center gap-6 pb-8">
          {favoriteGames.map((game) => (
            <GameItem
              key={game.id}
              game={game}
              Icon={Trash}
              isAddedToCart={Boolean(cart[game.id])}
              buttonTitle={{ title: 'Удалить из избранного' }}
              handleFavorites={deleteFavorite}
              handleCart={handleToggleCartItem}
            />
          ))}
        </ul>
      </AppContainer>
    </main>
  );
};
