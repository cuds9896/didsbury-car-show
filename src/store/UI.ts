import { UIStore } from "@/types/store/UIStore";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: UIStore = {
  showBurgerMenu: false,
};

const ui = createSlice({
  name: "ui",
  initialState,
  reducers: {
    clearUIStore: (state) => {
      state.showBurgerMenu = initialState.showBurgerMenu;
    },
    setBurgerMenu: (state, action: PayloadAction<boolean>) => {
      state.showBurgerMenu = action.payload;
    },
  },
});

export const { clearUIStore, setBurgerMenu } = ui.actions;

export default ui.reducer;
