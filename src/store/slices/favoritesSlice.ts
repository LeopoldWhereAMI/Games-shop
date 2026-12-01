import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Game } from "../../utils/games";

type FavoritesState = {
  items: Record<number, Game>;
};

const savedFavorites = localStorage.getItem("favorites");

const initialState: FavoritesState = {
  items: savedFavorites ? JSON.parse(savedFavorites) : {},
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFovorite: (state, action: PayloadAction<Game>) => {
      const game = action.payload;
      state.items[game.id] = game;
    },
    removeFavorite: (state, action: PayloadAction<number>) => {
      delete state.items[action.payload];
    },
    toggleFavorites: (state, action: PayloadAction<Game>) => {
      const game = action.payload;
      if (state.items[game.id]) {
        delete state.items[game.id];
      } else {
        state.items[game.id] = game;
      }
    },
  },
});

export const { addFovorite, removeFavorite, toggleFavorites } =
  favoritesSlice.actions;
export default favoritesSlice.reducer;
