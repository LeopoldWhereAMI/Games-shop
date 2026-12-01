import {
  type TypedUseSelectorHook,
  useDispatch,
  useSelector,
} from 'react-redux';
import type { RootState, AppDispatch } from './store'; // Путь к твоему файлу store.ts

// 1. Создаем типизированный Dispatch
// Теперь через него можно запускать асинхронные fetchGames
export const useAppDispatch = () => useDispatch<AppDispatch>();

// 2. Создаем типизированный Selector
// Теперь он будет "видеть" всё твое состояние (games, cart, и т.д.)
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
