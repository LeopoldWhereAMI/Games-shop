import { Link } from 'react-router-dom';

export const Logo = () => {
  return (
    <Link
      to={'/'}
      className="group flex items-center gap-2 no-underline max-sm:mx-auto"
    >
      {/* Иконка-заглушка (опционально, можно убрать) */}
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-400 text-blue-900 transition-transform duration-500 group-hover:rotate-360">
        <span className="text-lg font-black italic">G</span>
      </div>

      <h2 className="relative overflow-hidden text-2xl font-black tracking-tighter text-white uppercase transition-all">
        <span className="text-yellow-400 transition-colors duration-300 group-hover:text-white">
          Game
        </span>
        <span className="ml-1 transition-colors duration-300 group-hover:text-yellow-400">
          Store
        </span>

        {/* Анимированная полоска под текстом */}
        <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full" />
      </h2>
    </Link>
  );
};
