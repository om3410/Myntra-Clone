import { createSlice } from "@reduxjs/toolkit";

const itemsSlice = createSlice({
  name: "items",
  initialState: [],
  reducers: {
    addInitialItems: (state, action) => {
      return action.payload; // ✅ replace state with new items array
    },
  },
});

export const itemsActions = itemsSlice.actions;
export default itemsSlice.reducer;
