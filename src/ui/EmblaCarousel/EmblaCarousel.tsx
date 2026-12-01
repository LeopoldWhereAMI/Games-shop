import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import type { Game } from '../../utils/games';
import { Star } from 'lucide-react';
import { useState } from 'react';
import { LazyImage } from '../../components/LazyImage/LazyImage';
import { EmblaCarouselControlls } from './EmblaCarouselControls';
import { Link } from 'react-router-dom';

type EmblaCarouselProps = {
  games: Game[];
  title?: string;
};

export const EmblaCarousel = ({ games }: EmblaCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'start',
      breakpoints: {
        '(min-width: 768px)': { slidesToScroll: 2 },
        '(min-width: 1024px)': { slidesToScroll: 3 },
      },
    },
    [Autoplay({ delay: 100000, stopOnInteraction: true })]
  );

  const [selectedIndex, setSelectedIndex] = useState(0);

  const handlePrev = () => {
    emblaApi?.scrollPrev();
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : games.length - 1));
  };

  const handleNext = () => {
    emblaApi?.scrollNext();
    setSelectedIndex((prev) => (prev < games.length - 1 ? prev + 1 : 0));
  };

  if (!games.length) return null;

  return (
    <>
      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex gap-2 pr-4">
          {games.map((game) => (
            <div
              className="embla__slide box-border min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              key={game.id}
              onClick={() => setSelectedIndex(games.indexOf(game))}
            >
              <div className="group relative box-border overflow-hidden rounded bg-linear-to-br from-gray-900 to-black transition-all duration-200 hover:shadow">
                {/* Компактное изображение */}
                <Link
                  to={`/game/${game.id}`}
                  className="relative block h-48 overflow-hidden rounded md:h-56 lg:h-64"
                >
                  <LazyImage
                    src={game.posterHorizontal}
                    alt={game.title}
                    className="border border-transparent object-cover transition-all duration-300 group-hover:border-amber-400 group-hover:shadow-[0_0_15px_3px_rgba(255,200,0,0.5)]"
                  />
                </Link>
                {/* Компактный контент */}
                <div className="min-w-0 p-2">
                  <h3 className="mb-1 line-clamp-1 text-xs font-medium text-white">
                    {game.title}
                  </h3>
                  {game.rating && (
                    <div className="mb-0.5 flex items-center gap-0.5">
                      <Star className="h-2.5 w-2.5 fill-amber-300 text-amber-300" />
                      <span className="text-xs text-amber-300">
                        {game.rating.toFixed(1)}
                      </span>
                    </div>
                  )}
                  <div className="mt-1 flex items-center justify-between p-3 md:p-4">
                    <span className="text-xs font-bold text-amber-300">
                      {game.price ? `${game.price} ₽` : 'Бесплатно'}
                    </span>
                    <Link
                      to={'/'}
                      className="link-button px-1.5 py-0.5 text-xs"
                    >
                      Купить
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <EmblaCarouselControlls
        selectedIndex={selectedIndex}
        handlePrev={handlePrev}
        handleNext={handleNext}
        games={games}
        emblaApi={emblaApi}
        setSelectedIndex={setSelectedIndex}
      />
    </>
  );
};
