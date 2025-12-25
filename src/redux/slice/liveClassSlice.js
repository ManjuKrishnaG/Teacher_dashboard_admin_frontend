import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { get_meetings, join_meeting, create_meetings, teacher_live_class_history, teacher_cordinator_live_class_history_api } from '../../apiServices/apiConfig';

// Create meeting
export const create_meeting_thunk = createAsyncThunk(
  'bank/create_meeting_thunk',
  async (payload, { rejectWithValue }) => {
    try {
      const response = await create_meetings(payload);      
      return response;
    } catch (err) {
      let errorMessage = "Something went wrong";
      if (err.response) {
        errorMessage =
          err.response.data?.message ||
          err.response.data?.error ||
          JSON.stringify(err.response.data);
      } else if (err.message) {
        errorMessage = err.message;
      }
      return rejectWithValue(errorMessage);
    }
  }
);

// Get all meetings
export const getMeetings = createAsyncThunk(
  'liveClass/getMeetings',
  async (_, { rejectWithValue }) => {
    try {      
      const response = await get_meetings();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch booking data');
    }
  }
);

// Fetch teacher live class history with simple skip/limit pagination
export const fetchTeacherLiveClassHistory = createAsyncThunk(
  'liveClass/fetchTeacherHistory',
  async ({ limit = 10, page = 1, searchTerm = '' }, { rejectWithValue }) => {
    try {
      const response = await teacher_live_class_history({ limit, page, searchTerm });
      return response; // response should return { data: [...], currentPage, totalPages }
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to fetch history'
      );
    }
  }
);

// Join meeting
export const joinMeeting = createAsyncThunk(
  'liveClass/joinMeetings',
  async (data, { rejectWithValue }) => {
    try {
      const response = await join_meeting(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to register attendance');
    }
  }
);

export const fetchTeacherCordinatorLiveHistory = createAsyncThunk(
  'liveClass/fetchCordinatorTeacherHistory',
  async ({ limit = 10, page = 1, searchTerm = '' }, { rejectWithValue }) => {
    try {
      const response = await teacher_cordinator_live_class_history_api({ limit, page, searchTerm });
      return response; 
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Failed to fetch history'
      );
    }
  }
);

const liveClassSlice = createSlice({
  name: 'liveClass',
  initialState: {
    meetings: [],
    loading: false,
    error: null,
    joinMeetingLoading: false,
    joinMeetingError: "",
    meetingHistoryData: {
      data: [],
      currentPage: 1,
      totalPages: 1,
    },
    historyloading: false,
    historyerror: null,
    searchTerm: '',
     coordinatorHistoryData: {
    data: [],
    currentPage: 1,
    totalPages: 1,
  },
  coordinatorHistoryLoading: false,
  coordinatorHistoryError: null,
  },
  reducers: {
    reset_state: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
      state.meeting_data = null;
      state.meetings = [];
    },
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.meetingHistoryData.data = [];
      state.meetingHistoryData.currentPage = 1;
      state.meetingHistoryData.totalPages = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create meeting
      .addCase(create_meeting_thunk.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(create_meeting_thunk.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.meeting_data = action.payload;
        if (action.payload?.data) {
          state.meetings.push(action.payload.data);
        }
      })
      .addCase(create_meeting_thunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to create live class";
        state.success = false;
      })

      // Get meetings
      .addCase(getMeetings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMeetings.fulfilled, (state, action) => {
        state.loading = false;
        state.meetings = action.payload;
      })
      .addCase(getMeetings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Join meeting
      .addCase(joinMeeting.pending, (state) => {
        state.joinMeetingLoading = true;
        state.joinMeetingError = null;
      })
      .addCase(joinMeeting.fulfilled, (state) => {
        state.joinMeetingLoading = false;
      })
      .addCase(joinMeeting.rejected, (state, action) => {
        state.joinMeetingLoading = false;
        state.joinMeetingError = action.payload;
      })

      // Fetch teacher history (skip/limit)
      .addCase(fetchTeacherLiveClassHistory.pending, (state) => {
        state.historyloading = true;
        state.historyerror = null;
      })
      .addCase(fetchTeacherLiveClassHistory.fulfilled, (state, action) => {
        state.historyloading = false;
        state.meetingHistoryData.data = action.payload.data || [];
        state.meetingHistoryData.currentPage = action.payload.currentPage || 1;
        state.meetingHistoryData.totalPages = action.payload.totalPages || 1;
      })
      .addCase(fetchTeacherLiveClassHistory.rejected, (state, action) => {
        state.historyloading = false;
        state.historyerror = action.payload;
      }).addCase(fetchTeacherCordinatorLiveHistory.pending, (state) => {
  state.coordinatorHistoryLoading = true;
  state.coordinatorHistoryError = null;
})
.addCase(fetchTeacherCordinatorLiveHistory.fulfilled, (state, action) => {
  state.coordinatorHistoryLoading = false;
  state.coordinatorHistoryData.data = action.payload.data || [];
  state.coordinatorHistoryData.currentPage = action.payload.currentPage || 1;
  state.coordinatorHistoryData.totalPages = action.payload.totalPages || 1;
})
.addCase(fetchTeacherCordinatorLiveHistory.rejected, (state, action) => {
  state.coordinatorHistoryLoading = false;
  state.coordinatorHistoryError = action.payload || 'Failed to fetch coordinator history';
});

  },
});

export const { reset_state, setSearchTerm } = liveClassSlice.actions;

export default liveClassSlice.reducer;
