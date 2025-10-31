import { configureStore } from "@reduxjs/toolkit";
import categoriesReducer from "@/features/categories/categoriesSlice";
import subscribersReducer from "@/features/subscribers/subscribersSlice";
import campaignsReducer from "@/features/campaigns/campaignsSlice";
import authReducer from "@/features/auth/authSlice";
import analyticsReducer from "@/features/analytics/analyticsSlice";

export const store = configureStore({
  reducer: {
    categories: categoriesReducer,
    subscribers: subscribersReducer,
    campaigns: campaignsReducer,
    auth: authReducer,
    analytics: analyticsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

