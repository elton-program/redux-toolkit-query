import { configureStore } from "@reduxjs/toolkit";
import { userApi } from "../features/UserSlice";

export const store = configureStore({
  reducer: {
    userApi: userApi.reducer,
  },
  middleware: (getDefaultMiddlware) =>
    getDefaultMiddlware().concat(userApi.middleware),
});
