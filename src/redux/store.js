import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slice/authSlice';
import syllabusReducer from './slice/syllabusSlice';
import liveclassReducer from './slice/liveClassSlice';
import ProfileReducer from './slice/profileSlice';
import userManagementReducer from './slice/userManagementSlice';
import functionalityReducer from './slice/functionalitySlice'


export const store = configureStore({
  reducer: {
    auth: authReducer,
    syllabus : syllabusReducer,
    liveClass : liveclassReducer,
    profile : ProfileReducer,
    userManagement : userManagementReducer,
    menu : functionalityReducer
  }
})