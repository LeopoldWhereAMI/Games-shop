// import { createSlice } from "@reduxjs/toolkit";
// import { games, type Game } from "../../utils/games";

// type GamesState = {
//   games: Game[];
// };

// const initialState: GamesState = {
//   games: games,
// };

// const gamesSlice = createSlice({
//   name: "games",
//   initialState,
//   reducers: {},
// });

// export default gamesSlice.reducer;

import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from '@reduxjs/toolkit';
import { type Game } from '../../utils/games';

export const fetchGames = createAsyncThunk<
  Game[],
  void,
  { rejectValue: string }
>('games/fetchGames', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch('http://localhost:3001/games');
    if (!response.ok) throw new Error('Не удалось загрузить данные');
    return await response.json();
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

type GamesState = {
  games: Game[];
  status: 'idle' | 'loading' | 'success' | 'failed';
  error: string | null;
};

const initialState: GamesState = {
  games: [],
  status: 'idle',
  error: null,
};

const gamesSlice = createSlice({
  name: 'games',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Когда запрос ушел:
      .addCase(fetchGames.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      // Когда данные пришли:
      .addCase(fetchGames.fulfilled, (state, action: PayloadAction<Game[]>) => {
        state.status = 'success';
        state.games = action.payload; // action.payload - это массив из db.json
      })
      // Если что-то сломалось:
      .addCase(fetchGames.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || 'Неизвестная ошибка';
      });
  },
});
export default gamesSlice.reducer;
