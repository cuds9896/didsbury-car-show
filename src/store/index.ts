import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./UI";

export default configureStore({
  reducer: {
    ui: uiReducer,
  },
});
