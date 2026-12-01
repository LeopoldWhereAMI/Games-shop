import { MoveRight } from 'lucide-react';

type FilterTitleProps = {
  activeTitle: string;
  genre: string;
};

export const FilterTitle = ({ activeTitle, genre }: FilterTitleProps) => {
  return (
    <div className="mt-4 mb-2 flex max-w-fit items-center gap-2 rounded-lg bg-gray-800/20 p-2 text-white/80 uppercase italic max-sm:mt-1">
      <span className="text-xs">{activeTitle}</span>
      {genre && (
        <>
          <MoveRight /> <span>{genre}</span>
        </>
      )}
    </div>
  );
};
