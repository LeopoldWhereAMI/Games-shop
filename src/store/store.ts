import { configureStore } from "@reduxjs/toolkit";
import gamesReducer from "./slices/gamesSlice";
import favoritesReducer from "./slices/favoritesSlice";
import cartReducer from "./slices/cartSlice";
import filterReducer from "./slices/filterSlice";
import { createStorageMiddleware } from "./middleware/createStorageMiddleware";

const storageMiddleware = createStorageMiddleware(["favorites", "cart"]);

export const store = configureStore({
  reducer: {
    games: gamesReducer,
    favorites: favoritesReducer,
    cart: cartReducer,
    filter: filterReducer,
  },

  middleware: (getDefault) => getDefault().concat(storageMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
