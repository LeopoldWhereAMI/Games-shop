import { useState } from "react";
import type { Game } from "../utils/games";

export const useGamesPages = (games: Game[]) => {
  const [currentPage, setCurrentPage] = useState(0);

  const cardsPerPage = 8;
  const startIndex = currentPage * cardsPerPage;
  const endIndex = startIndex + cardsPerPage;
  const visibleCards = games.slice(startIndex, endIndex);
  const totalPages = Math.ceil(games.length / cardsPerPage);

  const pagePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
      console.log(games);
    }
  };

  const pageNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage((prev) => prev + 1);
  };

  return {
    pagePrev,
    pageNext,
    visibleCards,
    currentPage,
    totalPages,
  };
};
