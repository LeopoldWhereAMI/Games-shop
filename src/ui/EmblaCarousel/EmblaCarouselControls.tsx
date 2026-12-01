import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PaginationButton } from '../MyButton/PaginationButton';
import type { Game } from '../../utils/games';
import type { EmblaCarouselType } from 'embla-carousel';

type EmblaCarouselControllsProps = {
  selectedIndex: number;
  handlePrev: () => void;
  handleNext: () => void;
  games: Game[];
  emblaApi: EmblaCarouselType | undefined;
  setSelectedIndex: React.Dispatch<React.SetStateAction<number>>;
};

export const EmblaCarouselControlls = ({
  selectedIndex,
  handlePrev,
  handleNext,
  games,
  emblaApi,
  setSelectedIndex,
}: EmblaCarouselControllsProps) => {
  return (
    <div className="mt-4 flex items-center justify-center gap-3 max-sm:hidden">
      <PaginationButton
        onClick={handlePrev}
        btnIcon={<ChevronLeft className="h-6 w-6" />}
        aria-label="Предыдущий слайд"
      />
      <div className="flex gap-1">
        {games.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              emblaApi?.scrollTo(index);
              setSelectedIndex(index);
            }}
            // Добавляем p-2 для расширения области нажатия
            className="group p-2 focus:outline-none"
            aria-label={`Перейти к слайду ${index + 1}`}
          >
            {/* Сама точка находится внутри кнопки-контейнера */}
            <div
              className={`h-2 w-2 rounded-full transition-colors ${
                index === selectedIndex ? 'bg-amber-300' : 'bg-gray-600'
              } group-hover:bg-amber-200`}
            />
          </button>
        ))}
      </div>
      <PaginationButton
        onClick={handleNext}
        btnIcon={<ChevronRight className="h-6 w-6" />}
        aria-label="Следующий слайд"
      />
    </div>
  );
};
