export const PATHS = {
  MAIN: '/',
  GAME: '/game/:id',
  GAME_ID: (id: number) => `/game/${id}`,
  FAVORITES: '/favorites',
  CART: '/cart',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgotPassword',
  ALL: '/all',
};
