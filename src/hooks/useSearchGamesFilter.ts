import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import { useMemo } from 'react';
import { useAppSelector } from '../store/hooks';

export const useSearchGamesFilter = () => {
  // const games = useSelector((state: RootState) => state.games.games);
  const { games } = useAppSelector((state) => state.games);

  const searchValue = useSelector((state: RootState) => state.filter.search);

  const filteredGames = useMemo(
    () =>
      games.filter((game) =>
        game.title.toLowerCase().includes(searchValue.toLowerCase())
      ),
    [games, searchValue]
  );

  return { searchValue, filteredGames };
};
