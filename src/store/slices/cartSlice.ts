import { createSlice } from "@reduxjs/toolkit";
import type { Game } from "../../utils/games";

type CartState = {
  items: Record<number, Game>;
};

const savedCart = localStorage.getItem("cart");

const initialState: CartState = {
  items: savedCart ? JSON.parse(savedCart) : {},
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const game = action.payload;
      state.items[game.id] = game;
    },
    removeFromCart: (state, action) => {
      delete state.items[action.payload];
    },
    toggleCartItem: (state, action) => {
      const game = action.payload;
      if (state.items[game.id]) {
        delete state.items[game.id];
      } else {
        state.items[game.id] = game;
      }
    },
  },
});

export const { addToCart, removeFromCart, toggleCartItem } = cartSlice.actions;
export default cartSlice.reducer;
