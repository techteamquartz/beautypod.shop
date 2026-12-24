"use client";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  totalCount:0,
  showProductsCount:0
};

export const productsSlice: any = createSlice({
  name: "productsSlice",
  initialState,
  reducers: {
    setProductsCount: (state, action) => {
      state.totalCount = action.payload?.totalCount
      state.showProductsCount=action.payload?.showProductsCount
    },
  },
});

export const { setProductsCount } =
productsSlice.actions;
export default productsSlice.reducer;