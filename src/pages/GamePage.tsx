import { useParams } from 'react-router-dom';
import { LazyImage } from '../components/LazyImage/LazyImage';
import { Star, Calendar, Users, Tag } from 'lucide-react';
import { BackLink } from '../ui/BackLink/BackLink';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { useEffect } from 'react';
import { fetchGames } from '../store/slices/gamesSlice';
import { GameInfoBadge } from '../ui/GameInfoBadges/GameInfoBadge';
import { InfoSection } from '../ui/InfoSections/InfoSection';
import { GameError, GameLoader } from '../components/GameStatus/GameStatus';

export const GamePage = () => {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const { games, status } = useAppSelector((state) => state.games);

  // Добавляем автоматическую подгрузку данных при обновлении страницы
  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchGames());
    }
  }, [status, dispatch]);

  const game = games.find((g) => String(g.id) === String(id));

  if (status === 'loading') return <GameLoader />;
  if (status === 'idle') return null;
  if (!game) return <GameError />;

  return (
    <main className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-6xl">
        <BackLink />
        {/* Основная карточка игры */}
        <div className="overflow-hidden rounded-2xl border border-gray-700 bg-linear-to-br from-gray-800 to-gray-900 shadow-2xl">
          <div className="flex flex-col lg:flex-row">
            {/* Левая часть: изображение */}
            <div className="p-6 lg:w-2/5 lg:p-8">
              <div className="group relative aspect-3/4 overflow-hidden rounded-xl border-2 border-amber-300/20">
                <LazyImage
                  src={game.poster}
                  alt={game.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 right-4 rounded-lg bg-amber-300 px-4 py-2 font-bold text-black shadow-lg">
                  {game.price ? `${game.price} ₽` : 'Бесплатно'}
                </div>
              </div>
              {/* Кнопка покупки */}
              <button className="mt-6 w-full transform rounded-lg bg-linear-to-r from-amber-300 to-amber-400 py-3 font-bold text-black shadow-lg transition-all duration-300 hover:-translate-y-1 hover:from-amber-400 hover:to-amber-500">
                Купить сейчас
              </button>
            </div>
            {/* Правая часть: информация */}
            <div className="p-6 lg:w-3/5 lg:p-8">
              {/* Заголовок и рейтинг */}
              <div className="mb-6">
                <h1 className="mb-4 text-3xl font-bold text-white lg:text-4xl">
                  {game.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4">
                  {game.rating && (
                    <GameInfoBadge icon={Star}>
                      <span className="text-xl font-bold text-amber-300">
                        {game.rating.toFixed(1)}
                      </span>
                    </GameInfoBadge>
                  )}
                  {game.release && (
                    <GameInfoBadge icon={Calendar}>
                      <span className="text-white">{game.release} год</span>
                    </GameInfoBadge>
                  )}
                  {game.genre && (
                    <GameInfoBadge icon={Tag}>
                      <span className="text-white">
                        {game.genre.join(', ')}
                      </span>
                    </GameInfoBadge>
                  )}
                </div>
              </div>
              {/* Разработчики */}
              {game.creator && (
                <InfoSection title="Разработчики" icon={Users}>
                  <p className="text-lg text-white">{game.creator}</p>
                </InfoSection>
              )}
              {/* Описание */}
              <InfoSection title="Описание игры">
                <p className="text-lg leading-relaxed text-gray-200">
                  {game.desc}
                </p>
              </InfoSection>
              {/* Дополнительная информация */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {game.platforms && (
                  <InfoSection title="Платформы">
                    <p className="text-white">{game.platforms}</p>
                  </InfoSection>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
