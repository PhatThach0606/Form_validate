import { configureStore } from "@reduxjs/toolkit";
import studentSlice from "./student";
export const store = configureStore({
  reducer: {
    // Chua ca reducer con
    studentSlice,
  },
});
