import { Heart } from 'lucide-react';

import { useGameActions } from '../../hooks/useGameActions';
import type { Game } from '../../utils/games';
import { GameItem } from '../../components/GameItem/GameItem';

type GamesListProps = {
  paginatedGames: Game[];
};

export const GamesList = ({ paginatedGames }: GamesListProps) => {
  const { handleToggleFavorites, handleToggleCartItem, favorites, cart } =
    useGameActions();

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] justify-items-center gap-6 pb-8">
      {paginatedGames.map((game) => (
        <GameItem
          key={game.id}
          game={game}
          Icon={Heart}
          isFavorite={Boolean(favorites[game.id])}
          isAddedToCart={Boolean(cart[game.id])}
          buttonTitle={{ title: 'Добавить в избранное' }}
          handleFavorites={handleToggleFavorites}
          handleCart={handleToggleCartItem}
        />
      ))}
    </ul>
  );
};
