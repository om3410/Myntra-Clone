import { configureStore } from "@reduxjs/toolkit";
import itemsReducer from "./itemsSlice";
import fetchStatusReducer from "./fetchStatusSlice";
import bagReducer from "./bagSlice";

const myntraStore = configureStore({
  reducer: {
    items: itemsReducer, // ✅ items slice
    fetchStatus: fetchStatusReducer, // ✅ fetchStatus slice
    bag: bagReducer, // ✅ add bag slice
  },
});

export default myntraStore;
