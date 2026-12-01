import { Link } from 'react-router-dom';
import { ShoppingCart, type LucideIcon } from 'lucide-react';
import type { Game } from '../../utils/games';
import { LazyImage } from '../LazyImage/LazyImage';

type GameItemProps = {
  game: Game;
  Icon: LucideIcon;
  isFavorite?: boolean;
  isAddedToCart?: boolean;
  handleFavorites: (game: Game) => void;
  handleCart: (game: Game) => void;
  buttonTitle?: React.ButtonHTMLAttributes<HTMLButtonElement>;
};

export const GameItem = ({
  game,
  Icon,
  isFavorite,
  isAddedToCart,
  handleFavorites,
  handleCart,
  buttonTitle,
}: GameItemProps) => {
  return (
    <li
      className="flex h-full w-full flex-col overflow-hidden rounded-xl bg-slate-800 text-amber-50 shadow-md transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,200,0,0.5)] hover:ring-2 hover:ring-amber-400"
      aria-labelledby={`game-title-${game.id}`}
    >
      <div className="relative aspect-3/4 overflow-hidden rounded-t-xl bg-slate-900 shadow-lg">
        {/* Постер */}
        <Link to={`/game/${game.id}`} className="block">
          <LazyImage
            src={game.poster}
            alt={game.title}
            className="transition-filter block h-full w-full duration-300 hover:brightness-105"
          />
        </Link>
        {/* Кнопка избранного */}
        <button
          type="button"
          {...buttonTitle}
          onClick={() => handleFavorites(game)}
          className="absolute top-2 right-2 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/40 text-amber-50 backdrop-blur-md transition-all duration-200 hover:scale-110 hover:bg-black/60 focus:outline-none active:scale-90"
          aria-label={buttonTitle?.title ?? 'Добавить в избранное'}
        >
          <Icon
            size={18}
            className={
              isFavorite
                ? 'fill-red-500 text-red-500 transition-colors duration-300 hover:text-red-700'
                : 'text-white-400 transition-colors duration-300 hover:text-red-500'
            }
          />
        </button>
      </div>
      {/* Контент карточки */}
      <div className="flex flex-1 flex-col rounded-b-xl bg-linear-to-b from-slate-800 to-slate-900 p-2 shadow-inner md:p-4">
        <h3
          id={`game-title-${game.id}`}
          className="mb-1 line-clamp-1 flex min-h-6 items-center justify-center overflow-hidden text-center text-base leading-tight font-bold tracking-tight md:min-h-12 md:text-lg"
        >
          {game.title}
        </h3>

        <p className="hidden grow text-[11px] leading-relaxed text-slate-400 md:mt-1 md:mb-3 md:line-clamp-2 md:text-xs">
          {game.desc}
        </p>
        {/* Инфоблок: рейтинг + цена */}
        <div className="mb-3 flex items-center justify-between text-sm font-medium text-blue-200">
          <div className="flex items-center gap-2">
            <span aria-hidden className="text-yellow-300">
              ★
            </span>
            <span>{game.rating}</span>
          </div>
          <div className="rounded-md bg-black/25 px-2 py-0.5 font-mono text-xs text-amber-300 md:text-sm">
            <span>{game.price} руб</span>
          </div>
        </div>
        {/* Футер */}
        <div className="flex items-center gap-1.5 md:gap-2">
          <Link
            to={`/game/${game.id}`}
            className="link-button flex-1 truncate px-1 py-2 text-[10px] tracking-wider whitespace-nowrap uppercase md:text-xs"
          >
            Подробнее
          </Link>
          <button
            type="button"
            title="Добавить в корзину"
            onClick={() => handleCart(game)}
            className="inline-flex h-8 w-8 shrink-0 transform cursor-pointer items-center justify-center rounded-md bg-white/5 transition-all hover:bg-white/10 active:scale-90 md:h-9 md:w-9"
            aria-label="Добавить в корзину"
          >
            <ShoppingCart
              size={16}
              className={isAddedToCart ? 'text-green-500' : 'text-amber-50'}
            />
          </button>
        </div>
      </div>
    </li>
  );
};
