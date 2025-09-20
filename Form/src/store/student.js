import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  listStudent: [],
};

const studentSlice = createSlice({
  name: "studentSlice",
  initialState,
  reducers: {
    addStudent: (state, action) => {
      state.listStudent.push(action.payload);
    },
  },
});

export default studentSlice.reducer;
export const { addStudent } = studentSlice.actions;
