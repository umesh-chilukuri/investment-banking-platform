import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import dealReducer from "../features/deals/dealSlice";
import userReducer from "../features/users/userSlice";


export const store = configureStore({
  reducer: {
    auth: authReducer,
    deals: dealReducer,
    users: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;