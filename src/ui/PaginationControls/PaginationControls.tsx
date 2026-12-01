import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PaginationButton } from '../MyButton/PaginationButton';

type PaginationControlsProps = {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
};

export const PaginationControls = ({
  currentPage,
  totalPages,
  onPrev,
  onNext,
}: PaginationControlsProps) => {
  if (totalPages <= 1) {
    return (
      <p className="py-5 text-center text-2xl text-amber-300">
        {currentPage + 1}
      </p>
    );
  }

  return (
    <div className="flex items-center justify-center gap-3">
      <PaginationButton
        btnIcon={<ChevronLeft />}
        onClick={onPrev}
        disabled={currentPage === 0}
        aria-label="Вернуться на страницу назад"
        className={currentPage === 0 ? 'cursor-not-allowed opacity-50' : ''}
      />
      <p className="py-5 text-center text-2xl text-amber-300">
        {currentPage + 1}
      </p>
      <PaginationButton
        btnIcon={<ChevronRight />}
        onClick={onNext}
        disabled={currentPage === totalPages - 1}
        aria-label="Перейти на страницу вперёд"
        className={
          currentPage === totalPages - 1 ? 'cursor-not-allowed opacity-50' : ''
        }
      />
    </div>
  );
};
