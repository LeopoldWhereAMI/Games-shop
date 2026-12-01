import { CarouselSection } from '../components/Sections/CarouselSection';
import { GamesSection } from '../components/Sections/GamesSection';

export const MainPage = () => {
  return (
    <>
      <h2 className="xs:text-4xl xs:mb-8 mb-4 text-center text-2xl font-bold text-gray-300">
        Популярные игры
      </h2>
      <CarouselSection />
      <h2 className="xs:text-4xl xs:mb-8 mb-4 text-center text-2xl font-bold text-gray-300">
        Каталог игр
      </h2>
      <GamesSection />
    </>
  );
};
