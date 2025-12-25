import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { profile_update } from '../../apiServices/apiConfig';



export const profile_update_thunk = createAsyncThunk(
  'profile/profile_update_thunk',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await profile_update(payload);
      return response;
    } catch (err) {
      let errorMessage = "Something went wrong";

      if (err.response) {
        // If API sends error as { message: "Branch code duplicate" }
        errorMessage =
          err.response.data?.message ||
          err.response.data?.error ||
          JSON.stringify(err.response.data); // fallback if object
      } else if (err.message) {
        errorMessage = err.message;
      }
      return rejectWithValue(errorMessage);
    }
  }
);




const profileSlice = createSlice({
  name: 'profile',
  initialState: {
    profile: [],
    success: false,
    loading: false,
    error: null,
  },
  reducers: {
    reset_state: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(profile_update_thunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(profile_update_thunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        // state.profile = action.payload; // store response
        // optional: add new branch to list
        if (action.payload?.data) {
          state.profile.push(action.payload.data);
        }
      })
      .addCase(profile_update_thunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to update profile class";
        state.success = false;
      })
  },
});

export const { reset_state } = profileSlice.actions;

export default profileSlice.reducer;