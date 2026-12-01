import type { RootState } from '../../store/store';
import { useSelector } from 'react-redux';
import { EmblaCarousel } from '../../ui/EmblaCarousel/EmblaCarousel';
import { AppContainer } from '../../ui/Container/AppContainer';

export const CarouselSection = () => {
  const games = useSelector((state: RootState) => state.games.games);

  return (
    <section className="xs:mb-8 mb-4">
      <AppContainer>
        {games.length > 0 && <EmblaCarousel games={games} />}
      </AppContainer>
    </section>
  );
};
