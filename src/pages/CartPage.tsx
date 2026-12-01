import { Trash } from 'lucide-react';
import { CartTotalItems } from '../features/cart/CartTotalItems';
import { useGameActions } from '../hooks/useGameActions';

import { LazyImage } from '../components/LazyImage/LazyImage';
import { AppContainer } from '../ui/Container/AppContainer';
import { BackLink } from '../ui/BackLink/BackLink';

export const CartPage = () => {
  const { cart, deleteFromCart } = useGameActions();
  const cartGames = Object.values(cart);

  if (cartGames.length === 0) {
    return (
      <p className="mt-10 text-center text-xl text-amber-50">Корзина пуста</p>
    );
  }

  return (
    <main className="mx-auto max-w-6xl text-amber-50">
      <h1 className="xs:text-4xl xs:mb-8 my-4 text-center text-2xl font-bold">
        Корзина
      </h1>
      <AppContainer>
        <BackLink />
        <h2 className="xs:mb-8 xs:text-3xl mb-3 text-center text-lg font-semibold">
          Добавленные товары
        </h2>
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="flex-1">
            <ul className="flex flex-col gap-4">
              {cartGames.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center gap-4 rounded-lg border border-transparent bg-gray-900 p-4 shadow-sm transition-all duration-300 hover:border-amber-400 hover:bg-gray-800 hover:shadow-[0_0_15px_3px_rgba(255,200,0,0.3)]"
                >
                  <div className="w-24 overflow-hidden rounded-lg">
                    <LazyImage
                      src={item.poster}
                      alt={item.title}
                      // className="w-full h-full"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <p className="text-lg font-semibold">{item.title}</p>
                    <span className="font-medium text-amber-300">
                      Цена: {item.price} ₽
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteFromCart(item)}
                    className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/40 text-amber-50 backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-black/60 focus:ring-2 focus:ring-yellow-300 focus:outline-none"
                  >
                    <Trash className="h-5 w-5 text-white transition-colors duration-300 hover:text-red-500" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
          {/* Правая колонка: итоги */}
          <CartTotalItems items={cartGames} />
        </div>
      </AppContainer>
    </main>
  );
};
