import { PaginationControls } from '../../ui/PaginationControls/PaginationControls';
import { AppContainer } from '../../ui/Container/AppContainer';
import { GameFilterBar } from '../../features/games/GameFilterBar';
import { useActiveFilterTitle } from '../../hooks/useActiveFilterTitle';
import { usePagination } from '../../hooks/usePagination';
import { useGamesFilters } from '../../hooks/useGamesFilters';
import { FilterTitle } from '../../ui/FilterTitle/FilterTitle';
import { GamesList } from '../../features/games/GamesList';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { useEffect } from 'react';
import { fetchGames } from '../../store/slices/gamesSlice';

export const GamesSection = () => {
  const dispatch = useAppDispatch();
  const { games, status, error } = useAppSelector((state) => state.games);
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchGames());
    }
  }, [status, dispatch]);
  const { filteredGames, genre, setGenre } = useGamesFilters(games);
  const { pagePrev, pageNext, currentPage, totalPages, paginatedGames } =
    usePagination(filteredGames);
  const { activeTitle, activeFilter, navLinkFilters } = useActiveFilterTitle();

  if (status === 'loading') {
    return (
      <AppContainer>
        <p className="py-20 text-center text-2xl text-white">
          Загрузка каталога игр...
        </p>
      </AppContainer>
    );
  }

  if (status === 'failed') {
    return (
      <AppContainer>
        <p className="py-20 text-center text-2xl text-red-500">
          Ошибка: {error}
        </p>
      </AppContainer>
    );
  }

  return (
    <section>
      <AppContainer>
        <GameFilterBar
          activeFilter={activeFilter}
          navLinkFilters={navLinkFilters}
          genre={genre}
          setGenre={setGenre}
        />

        <FilterTitle activeTitle={activeTitle} genre={genre} />

        <GamesList paginatedGames={paginatedGames} />
        {paginatedGames.length ? (
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            onPrev={pagePrev}
            onNext={pageNext}
          />
        ) : (
          <p className="my-8 text-center text-2xl text-white">
            По вашему запросу игр не найдено
          </p>
        )}
      </AppContainer>
    </section>
  );
};
