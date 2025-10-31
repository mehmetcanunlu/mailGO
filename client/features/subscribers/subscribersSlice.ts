import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface Subscriber {
  _id: string;
  name: string;
  surname: string;
  email: string;
  isUnsubscribed: boolean;
  category?: string;
  analytics: {
    clickCount: number;
    totalSentEmails: number;
  };
  createdAt?: string;
  updatedAt?: string;
}

interface SubscribersState {
  subscribers: Subscriber[];
  loading: boolean;
  error: string | null;
}

const initialState: SubscribersState = {
  subscribers: [],
  loading: false,
  error: null,
};

export const fetchSubscribers = createAsyncThunk(
  "subscribers/fetchSubscribers",
  async () => {
    const API = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";
    const response = await fetch(`${API}/api/subscribers`);
    if (!response.ok) {
      throw new Error("Failed to fetch subscribers");
    }
    const data = await response.json();
    return data.data || [];
  }
);

const subscribersSlice = createSlice({
  name: "subscribers",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSubscribers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSubscribers.fulfilled, (state, action: PayloadAction<Subscriber[]>) => {
        state.loading = false;
        state.subscribers = action.payload;
      })
      .addCase(fetchSubscribers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch subscribers";
      });
  },
});

export const { clearError } = subscribersSlice.actions;
export default subscribersSlice.reducer;

