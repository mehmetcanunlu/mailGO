import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface AnalyticsData {
  totalSubscribers: number;
  unsubscribedCount: number;
  totalSentEmails: number;
  totalCampaignClicks: number;
  dateRange?: {
    startDate: string;
    endDate: string;
  };
}

interface AnalyticsState {
  data: AnalyticsData | null;
  loading: boolean;
  error: string | null;
}

const initialState: AnalyticsState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchAnalytics = createAsyncThunk(
  "analytics/fetchAnalytics",
  async (dateRange?: { startDate: string; endDate: string }) => {
    const API = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";
    let url = `${API}/api/analytics`;
    if (dateRange) {
      url += `?startDate=${dateRange.startDate}&endDate=${dateRange.endDate}`;
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch analytics");
    }
    const data = await response.json();
    return data.data;
  }
);

const analyticsSlice = createSlice({
  name: "analytics",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnalytics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnalytics.fulfilled, (state, action: PayloadAction<AnalyticsData>) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchAnalytics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch analytics";
      });
  },
});

export const { clearError } = analyticsSlice.actions;
export default analyticsSlice.reducer;

