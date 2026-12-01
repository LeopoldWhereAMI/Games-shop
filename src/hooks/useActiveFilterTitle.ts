import { useLocation } from 'react-router-dom';
import { navLinkFilters } from '../constants/filters';

export const useActiveFilterTitle = () => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const activeFilter = params.get('filter') || 'all';

  const activeTitle =
    navLinkFilters.find((f) => f.value === activeFilter)?.name || 'Все игры';

  return { activeTitle, activeFilter, navLinkFilters };
};
