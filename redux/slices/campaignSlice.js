import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Thunk to fetch campaigns from our Next.js API route
export const fetchCampaigns = createAsyncThunk(
  "campaigns/fetchCampaigns",
  async () => {
    const res = await fetch("/api/campaigns");
    const data = await res.json();
    return data;
  }
);

const campaignSlice = createSlice({
  name: "campaigns",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCampaigns.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCampaigns.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchCampaigns.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load campaigns";
      });
  },
});

export default campaignSlice.reducer;
