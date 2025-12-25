import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getUserStatus, login_teacher, logoutApi, temp_login } from "../../apiServices/apiConfig";

export const login = createAsyncThunk(
    'auth/teacher_login',
    async (data, { rejectWithValue }) => {
        try {
            const response = await login_teacher(data)
            return response
        } catch (error) {
            if (error.data) {
                return rejectWithValue({
                message: error.data?.message || 'Something went wrong. Please try again.',
                statusCode: error.data?.statusCode || 400
            });
            }
            return rejectWithValue({
                message: 'Something went wrong. Please try again.',
                statusCode: 500
            });
        }
    }
) 


export const renew_session = createAsyncThunk(
    'auth/getUserStatus',
    async (data, { rejectWithValue }) => {
        try {
            const response = await getUserStatus(data)
            return response
        } catch (error) {
            if (error.response?.data) {
                return rejectWithValue(error.response.data);
            }
            return rejectWithValue({
                message: 'Something went wrong. Please try again.',
                statusCode: 500
            });
        }
    }
) 

export const confirm_temp_login = createAsyncThunk(
    'auth/confirm_temp_login',
    async (data, { rejectWithValue }) => {
        try {
            const response = await temp_login(data)
            return response
        } catch (error) {
            if (error.data) {
                return rejectWithValue({
                message: error.data?.message || 'Something went wrong. Please try again.',
                statusCode: error.data?.statusCode || 400
            });
            }
            return rejectWithValue({
                message: 'Something went wrong. Please try again.',
                statusCode: 500
            });
        }
    }
) 



// export const teacher_logout = createAsyncThunk(
//     'auth/teacher_logout',
//     async (_, { rejectWithValue }) => {
//         try {
//             const response = await logout(data)
//             return response
//         } catch (error) {
//             if (error.data) {
//                 return rejectWithValue({
//                 message: error.data?.message || 'Something went wrong. Please try again.',
//                 statusCode: error.data?.statusCode || 400
//             });
//             }
//             return rejectWithValue({
//                 message: 'Something went wrong. Please try again.',
//                 statusCode: 500
//             });
//         }
//     }
// ) 




// Thunk
export const teacher_logout = createAsyncThunk(
  "auth/teacher_logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await logoutApi();
      return response;
    } catch (error) {
      return rejectWithValue({
        message: error.data?.message || "Something went wrong. Please try again.",
        statusCode: error.data?.statusCode || 400,
      });
    }
  }
);








const authSlice = createSlice({
    name : "auth",
    initialState : {
        loginLoading : false,
        loginData : null,
        loginError : null,
        tempLoginLoading : false,
        tempLoginData : null,
        tempLoginError : null,
        logoutLoading : false
    },
    extraReducers : (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loginLoading = true,
                state.loginData = null,
                state.loginError = null
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loginLoading = false
                state.loginData = action.payload
                state.loginError = null
            })
            .addCase(login.rejected, (state, action) => {
                state.loginLoading = false
                state.loginData = null
                state.loginError = action.payload || "Something went wrong"
            })
            .addCase(confirm_temp_login.pending, (state) => {
                state.tempLoginLoading = true,
                state.tempLoginData = null,
                state.tempLoginError = null
            })
            .addCase(confirm_temp_login.fulfilled, (state, action) => {
                state.tempLoginLoading = false
                state.tempLoginData = action.payload
                state.tempLoginError = null
            })
            .addCase(confirm_temp_login.rejected, (state, action) => {
                state.tempLoginLoading = false
                state.tempLoginData = null
                state.tempLoginError = action.payload || "Something went wrong"
            })
            .addCase(teacher_logout.pending, (state) => {
                state.logoutLoading = true
            })
             .addCase(teacher_logout.fulfilled, (state, action) => {
                state.logoutLoading = false
              
            })
            .addCase(teacher_logout.rejected, (state, action) => {
                state.logoutLoading = false
            })
        
    }
})

export default authSlice.reducer