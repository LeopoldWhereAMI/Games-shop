import { NavLink } from 'react-router-dom';
import { MySelect } from '../../ui/MySelect/MySelect';
import type { Dispatch } from 'react';
import type React from 'react';

type GameFilterBarProps = {
  activeFilter: string;
  navLinkFilters: {
    name: string;
    value: string;
  }[];
  genre: string;
  setGenre: Dispatch<React.SetStateAction<string>>;
};

export const GameFilterBar = ({
  activeFilter,
  navLinkFilters,
  genre,
  setGenre,
}: GameFilterBarProps) => {
  return (
    <nav className="xs:p-4 rounded-md bg-black p-2 text-white">
      <div className="xs:flex-row xs:items-center xs:justify-between flex flex-col gap-4 text-xs sm:text-base">
        <ul className="no-scrollbar xs:gap-4 flex items-center gap-2 overflow-x-auto py-1 md:gap-8 md:overflow-visible">
          {navLinkFilters.map((filter) => (
            <li key={filter.value} className="shrink-0">
              <NavLink
                to={`/?filter=${filter.value}`}
                className={`${
                  activeFilter === filter.value
                    ? 'font-bold text-amber-300'
                    : 'text-white'
                } whitespace-nowrap transition-colors hover:text-amber-300 max-sm:tracking-tighter`}
              >
                {filter.name}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="ml-auto">
          <MySelect value={genre} setValue={setGenre} />
        </div>
      </div>
    </nav>
  );
};
