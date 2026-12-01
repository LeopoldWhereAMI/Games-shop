import { Link } from 'react-router-dom';
import type { Game } from '../utils/games';
import { MAX_VISIBLE_TITLES } from '../constants/constants';

type AutocompleteListProps = {
  filteredGames: Game[];
  activeIndex: number;
  searchValue: string;
  handleSelectGame: () => void;
};

export const AutocompleteList = ({
  filteredGames,
  activeIndex,
  searchValue,
  handleSelectGame,
}: AutocompleteListProps) => {
  const filteredSerchedGamesTitles = filteredGames.filter(
    (_, index) => index < MAX_VISIBLE_TITLES
  );

  return (
    <ul className="absolute top-full right-0 left-0 z-50 mt-1 rounded-md bg-amber-50 text-black shadow-lg">
      {filteredSerchedGamesTitles.map((game, index) => (
        <li
          key={game.id}
          className={`p-2 transition-colors duration-200 ease-in-out ${
            activeIndex === index
              ? 'bg-blue-600! text-white'
              : 'text-black hover:bg-amber-200'
          }`}
        >
          <Link
            to={`/game/${game.id}`}
            onClick={handleSelectGame}
            className="cursor-pointer"
          >
            {game.title}
          </Link>
        </li>
      ))}
      {filteredSerchedGamesTitles.length > MAX_VISIBLE_TITLES - 1 && (
        <Link
          to={`/all?search=${searchValue}`}
          onClick={handleSelectGame}
          state={filteredGames}
          className="block w-full cursor-pointer rounded-md bg-amber-300 p-1.5 text-center shadow-sm transition-colors duration-200 hover:bg-yellow-400"
        >
          Показать все
        </Link>
      )}
    </ul>
  );
};
