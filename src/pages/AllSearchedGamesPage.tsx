import { Link, useLocation } from 'react-router-dom';
import type { Game } from '../utils/games';
import { BackLink } from '../ui/BackLink/BackLink';
import { LazyImage } from '../components/LazyImage/LazyImage';
import { AppContainer } from '../ui/Container/AppContainer';
import { PaginationControls } from '../ui/PaginationControls/PaginationControls';
import { usePagination } from '../hooks/usePagination';

export const AllSearchedGamesPage = () => {
  const location = useLocation();
  const filteredGames = location.state as Game[];
  const { pagePrev, pageNext, currentPage, totalPages, paginatedGames } =
    usePagination(filteredGames);

  return (
    <main className="text-white">
      <AppContainer>
        <BackLink />
        <h1 className="xs:text-4xl xs:mb-8 mb-4 text-center text-2xl font-bold text-gray-300">
          Найденные игры
        </h1>
        <p className="mb-2.5 text-center">
          По вашему запросу найдено {filteredGames.length} игр
        </p>
        <ul className="mx-auto flex max-w-[80%] flex-row flex-wrap gap-2.5 sm:flex-col">
          {paginatedGames.map((game) => (
            <li
              key={game.id}
              className="flex flex-col items-center justify-between gap-4 rounded-lg border border-transparent bg-gray-900 p-4 shadow-sm transition-all duration-300 hover:border-amber-400 hover:bg-gray-800 hover:shadow-[0_0_15px_3px_rgba(255,200,0,0.3)] sm:flex-row"
            >
              <div className="xs:w-24 w-full overflow-hidden rounded-lg pr-2">
                <LazyImage src={game.poster} alt={game.poster} />
              </div>
              <div className="flex flex-1 pr-2 text-lg font-semibold">
                <h3>{game.title}</h3>
              </div>
              <div className="flex flex-col justify-end">
                <Link to={`/game/${game.id}`} className="link-button p-2">
                  Подробнее
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onPrev={pagePrev}
          onNext={pageNext}
        />
      </AppContainer>
    </main>
  );
};
