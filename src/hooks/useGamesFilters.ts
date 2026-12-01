import { useSearchParams } from "react-router-dom";
import type { Game } from "../utils/games";
import { useState } from "react";

export const useGamesFilters = (allGames: Game[]) => {
  const [genre, setGenre] = useState("");
  const [searchParams] = useSearchParams();
  const filter = searchParams.get("filter");
  const currentYear = new Date().getFullYear();

  //Фильтр по параметру из URL
  const filteredGamesByParam = allGames.filter((game) => {
    switch (filter) {
      case "new":
        return Number(game.release) === currentYear;
      case "rating":
        return Number(game.rating) >= 4;
      case "multiplayer":
        return game.multiplayer;
      default:
        return true;
    }
  });

  // Фильтр по жанрам
  const filteredGames = filteredGamesByParam.filter((g) =>
    g.genre?.toString().toLowerCase().includes(genre.toLowerCase())
  );

  return { filteredGames, genre, setGenre };
};
