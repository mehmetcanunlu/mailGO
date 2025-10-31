import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";

export interface Campaign {
  _id: string;
  name: string;
  description?: string;
  clickCount: number;
  category: string;
  targetLink: string;
  createdAt?: string;
  updatedAt?: string;
}

interface CampaignsState {
  campaigns: Campaign[];
  loading: boolean;
  error: string | null;
}

const initialState: CampaignsState = {
  campaigns: [],
  loading: false,
  error: null,
};

export const fetchCampaigns = createAsyncThunk(
  "campaigns/fetchCampaigns",
  async () => {
    const API = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";
    const response = await fetch(`${API}/api/campaigns`);
    if (!response.ok) {
      throw new Error("Failed to fetch campaigns");
    }
    const data = await response.json();
    return data.data || [];
  }
);

const campaignsSlice = createSlice({
  name: "campaigns",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCampaigns.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCampaigns.fulfilled, (state, action: PayloadAction<Campaign[]>) => {
        state.loading = false;
        state.campaigns = action.payload;
      })
      .addCase(fetchCampaigns.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch campaigns";
      });
  },
});

export const { clearError } = campaignsSlice.actions;
export default campaignsSlice.reducer;

