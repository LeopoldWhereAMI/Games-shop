import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  search: "",
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setFilteredItems: (state, action) => {
      state.search = action.payload;
    },
  },
});

export const { setFilteredItems } = filterSlice.actions;
export default filterSlice.reducer;
