import type { Game } from '../../utils/games';

type CartTotalItemsProps = {
  items: Game[];
};

export const CartTotalItems = ({ items }: CartTotalItemsProps) => {
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);
  const cartLength = items.length;

  return (
    <section className="flex max-h-72 w-full flex-col justify-between rounded-xl bg-gray-800 p-4 shadow-lg lg:w-64">
      <div className="flex flex-col gap-4">
        <h2 className="border-b border-amber-300 pb-2 text-2xl font-bold">
          Итого
        </h2>
        <p className="text-lg">
          Всего игр: <span className="font-semibold">{cartLength}</span>
        </p>
        <p className="text-lg">
          Общая сумма: <span className="font-semibold">{totalPrice} ₽</span>
        </p>
      </div>
      <button className="w-full cursor-pointer rounded-lg bg-green-500 py-3 text-lg font-semibold text-amber-50 shadow-md transition-colors duration-200 hover:bg-green-600">
        Оформить заказ
      </button>
    </section>
  );
};
