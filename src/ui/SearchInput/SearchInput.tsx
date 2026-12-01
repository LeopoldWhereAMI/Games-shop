import { Search } from 'lucide-react';
import React, { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { useDispatch } from 'react-redux';
import { setFilteredItems } from '../../store/slices/filterSlice';
import { useSearchGamesFilter } from '../../hooks/useSearchGamesFilter';
import { AutocompleteList } from '../AutocompleteList';
import { MAX_VISIBLE_TITLES } from '../../constants/constants';
import { useNavigate } from 'react-router-dom';

export const SearchInput = () => {
  const { searchValue, filteredGames } = useSearchGamesFilter();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const serchWrapperRef = useRef<HTMLDivElement>(null);

  const handleNavigationKeys = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      isOpen &&
      e.key === 'ArrowDown' &&
      activeIndex < MAX_VISIBLE_TITLES - 1
    ) {
      setActiveIndex(activeIndex + 1);
    }
    if (isOpen && e.key === 'ArrowUp' && activeIndex > 0) {
      setActiveIndex(activeIndex - 1);
    }
    if (isOpen && e.key === 'Enter') {
      const selectedGame = filteredGames[activeIndex];
      if (selectedGame) {
        navigate(`/game/${selectedGame.id}`);
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        serchWrapperRef.current &&
        !serchWrapperRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    dispatch(setFilteredItems(value));
    if (value.length > 0) {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  const handleSelectGame = () => {
    dispatch(setFilteredItems(''));
    setIsOpen(false);
  };

  return (
    <div className="w-full max-w-md">
      <div ref={serchWrapperRef} className="relative w-full">
        <input
          value={searchValue}
          onChange={(e) => handleInputChange(e)}
          onKeyDown={(e) => handleNavigationKeys(e)}
          type="text"
          placeholder="Найти игру"
          className="w-full rounded-md bg-white py-2 pr-3 pl-10 text-blue-800 placeholder-blue-400 shadow-sm transition-all duration-300 focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 focus:outline-none"
        />
        <Search className="absolute top-1/2 left-3 -translate-y-1/2 cursor-pointer text-blue-400" />
        {isOpen && (
          <AutocompleteList
            filteredGames={filteredGames}
            activeIndex={activeIndex}
            searchValue={searchValue}
            handleSelectGame={handleSelectGame}
          />
        )}
      </div>
    </div>
  );
};
