import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  create_user_management,
  get_user_management,
  get_board_list,
  get_grade_list,
  get_stream_list,
  get_group_list,
  get_subject_list,
  delete_user_management,
  update_user_management,
  get_one_user_management,
  liveClassCount,
  teacherliveClassCount
} from '../../../src/apiServices/apiConfig';


export const live_class_count = createAsyncThunk(
  "/liveClass/liveclass-count",
  async (data, { rejectWithValue }) => {
    try {
      const response = await liveClassCount(data);
      return response || []
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

export const updateUserManagement = createAsyncThunk(
  '/auth/update-teacher/:teacherId',
  async ({ teacherId, data }, { rejectWithValue }) => {
    try {
      const response = await update_user_management(teacherId, data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
);

export const deleteUserManagement = createAsyncThunk(
  '/auth/delete-teacher',
  async (id, { rejectWithValue }) => {
    try {
      const response = await delete_user_management({ teacherId: id });
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const userManagementCreate = createAsyncThunk(
  'auth/register',
  async (data, { rejectWithValue }) => {
    try {
      const response = await create_user_management(data);
      return response.data;
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
    }
  }
);

export const userManagementGet = createAsyncThunk(
  'list/teachers',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_user_management(data);
      return response || [];
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
    }
  }
);

export const getOneUserManagement = createAsyncThunk(
  '/auth/get-one-teacher-detail',
  async (id, { rejectWithValue }) => {
    try {
      const response = await get_one_user_management(id);
      return response || [];
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
    }
  }
);



export const getBoardList = createAsyncThunk(
  'list/board',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_board_list(data);
      return response.data;
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
    }
  }
);

export const getGradeList = createAsyncThunk(
  'list/grade',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_grade_list(data);
      return response.data;
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
    }
  }
);

export const getStreamList = createAsyncThunk(
  'syllabus/getStreams',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_stream_list(data);
      return response.data;
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
    }
  }
);

export const getGroupList = createAsyncThunk(
  'syllabus/getGroups',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_group_list(data);
      return response.data;
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
    }
  }
);

export const getSubjectList = createAsyncThunk(
  'syllabus/getSubjects',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_subject_list(data);
      return response.data;
    } catch (error) {
      console.error("Error:", error);
      return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
    }
  }
);

export const teacher_live_class_count = createAsyncThunk(
  "/liveClass/teacher-liveclass-count",
  async ({teacherId:teacherId}, { rejectWithValue }) => {
    try {
      const response = await teacherliveClassCount({teacherId:teacherId});
      return response || []
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: 'Something went wrong!' });
    }
  }
)

const userManagementSlice = createSlice({
  name: 'userManagement',
  initialState: {
    userManagementData: null,
    liveClassCountData: [],
    teacherliveClassCountData: [],
    boardList: [],
    gradeList: [],
    streamList: [],
    groupList: [],
    subjectList: [],
    success: false,
    loading: false,
    error: null,
    totalPages: 0,
    totalTeachers: 0,
    currentPage: 1,
  },
  reducers: {
    reset_state: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
    reset_lists: (state) => {
      state.boardList = [];
      state.gradeList = [];
      state.streamList = [];
      state.groupList = [];
      state.subjectList = [];
    },
  },
  extraReducers: (builder) => {
    builder
      // User Management Create Cases
      .addCase(userManagementCreate.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(userManagementCreate.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        if (action.payload?.data) {
          state.userManagementData.push(action.payload.data);
        }
      })
      .addCase(userManagementCreate.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to create user management";
        state.success = false;
      })

      // Get Board List Cases
      .addCase(getBoardList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBoardList.fulfilled, (state, action) => {
        state.loading = false;
        state.boardList = action.payload?.data || action.payload || [];
      })
      .addCase(getBoardList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch board list";
        state.boardList = [];
      })

      // Get Grade List Cases
      .addCase(getGradeList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getGradeList.fulfilled, (state, action) => {
        state.loading = false;
        state.gradeList = action.payload?.data || action.payload || [];
      })
      .addCase(getGradeList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch grade list";
        state.gradeList = [];
      })

      // Get Stream List Cases
      .addCase(getStreamList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getStreamList.fulfilled, (state, action) => {
        state.loading = false;
        state.streamList = action.payload?.data || action.payload || [];
      })
      .addCase(getStreamList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch stream list";
        state.streamList = [];
      })

      // Get Group List Cases
      .addCase(getGroupList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getGroupList.fulfilled, (state, action) => {
        state.loading = false;
        state.groupList = action.payload?.data || action.payload || [];
      })
      .addCase(getGroupList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch group list";
        state.groupList = [];
      })

      // Get Subject List Cases
      .addCase(getSubjectList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSubjectList.fulfilled, (state, action) => {
        state.loading = false;
        state.subjectList = action.payload?.data || action.payload || [];
      })
      .addCase(getSubjectList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch subject list";
        state.subjectList = [];
      })

      // User Management Get Cases
      .addCase(userManagementGet.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(userManagementGet.fulfilled, (state, action) => {
        state.loading = false;

        // Handle both response structures
        if (action.payload && typeof action.payload === 'object') {
          state.userManagementData = action.payload.data || action.payload;
          state.totalPages = action.payload.totalPages || 0;
          state.totalTeachers = action.payload.totalTeachers || 0;
          state.currentPage = action.payload.currentPage || 1;
        } else {
          state.userManagementData = action.payload;
        }
      })
      .addCase(userManagementGet.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch user management data";
        state.userManagementData = [];
      })
      .addCase(live_class_count.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(live_class_count.fulfilled, (state, action) => {
        state.loading = false;
        state.liveClassCountData = action.payload.data;
      })
      .addCase(live_class_count.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch live class count';
      })
            .addCase(teacher_live_class_count.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(teacher_live_class_count.fulfilled, (state, action) => {
        state.loading = false;
        state.teacherliveClassCountData = action.payload.data;
      })
      .addCase(teacher_live_class_count.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || 'Failed to fetch live class count';
      })

  },
});

export const { reset_state, reset_lists } = userManagementSlice.actions;
export default userManagementSlice.reducer;