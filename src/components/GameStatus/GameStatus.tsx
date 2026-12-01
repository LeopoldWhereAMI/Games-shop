export const GameLoader = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-900">
      <p className="text-2xl font-semibold text-amber-300">
        Загрузка данных...
      </p>
    </div>
  );
};

export const GameError = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-b from-gray-900 to-black">
      <p className="text-2xl font-semibold text-amber-300">Игра не найдена</p>
    </div>
  );
};
