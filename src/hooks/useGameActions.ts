import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store/store";
import type { Game } from "../utils/games";
import {
  removeFavorite,
  toggleFavorites,
} from "../store/slices/favoritesSlice";
import {
  addToCart,
  removeFromCart,
  toggleCartItem,
} from "../store/slices/cartSlice";

export const useGameActions = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.items);
  const cart = useSelector((state: RootState) => state.cart.items);

  const handleToggleFavorites = (game: Game) => {
    dispatch(toggleFavorites(game));
  };

  const deleteFavorite = (game: Game) => {
    dispatch(removeFavorite(game.id));
  };

  const handleAddToCart = (game: Game) => {
    dispatch(addToCart(game));
  };

  const deleteFromCart = (item: Game) => {
    dispatch(removeFromCart(item.id));
  };

  const handleToggleCartItem = (game: Game) => {
    dispatch(toggleCartItem(game));
  };

  return {
    handleToggleFavorites,
    deleteFavorite,
    handleAddToCart,
    favorites,
    cart,
    deleteFromCart,
    handleToggleCartItem,
  };
};
