import { useEffect, useState } from 'react';
import type { Game } from '../utils/games';

export const usePagination = (games: Game[]) => {
  const [currentPage, setCurrentPage] = useState(0);

  const cardsPerPage = 10;
  const totalPages = Math.ceil(games.length / cardsPerPage); // 12 : 8 (2)

  const startIndex = currentPage * cardsPerPage; //startIndex = 0 * 8 (0)

  const endIndex = startIndex + cardsPerPage; //endIndex = 0 * 8 + 8 (8)

  const paginatedGames = games.slice(startIndex, endIndex); //игры от 0 до 8 индекса

  //При изменении данных, от которых зависит пагинация → сбрасываем текущую страницу на валидную
  useEffect(() => {
    if (currentPage > totalPages - 1) {
      setCurrentPage(totalPages > 0 ? totalPages - 1 : 0);
    }
  }, [currentPage, totalPages]);

  const pagePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const pageNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage((prev) => prev + 1);
  };

  return {
    pagePrev,
    pageNext,
    paginatedGames,
    currentPage,
    totalPages,
  };
};
