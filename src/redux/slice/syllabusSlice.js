import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { chapter_question_answer_details, chapter_question_answer_list, chapter_question_delete, chapter_question_update, create_chapter, create_question, create_subject, get_all_subjects, get_filtered_subjects, update_subject, has_question_collection, clone_question_collection, deactivate_subject_api, deleteChapterQuestionApi, create_question_coordinator, has_question_collection_coordinator, clone_question_collection_coordinator_api, chapter_question_answer_list_coordinator_api, deleteChapterQuestionCoordinatorApi } from "../../apiServices/apiConfig";

export const chapter_question_answer = createAsyncThunk(
    'subject/chapter_question_answer',
    async ({ page, limit, search }, { rejectWithValue }) => {
        try {
            const response = await chapter_question_answer_list(page, limit, search);
            return response;
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
        }
    }
)

export const chapter_question_answer_detail = createAsyncThunk(
  'subject/chapter/question/answer/details',
  async ({ id, page, limit, search }, { rejectWithValue }) => {
    try {
      const response = await chapter_question_answer_details(id, page, limit, search);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
);


export const update_question = createAsyncThunk(
    'subject/chapter/update_question',
    async (data, { rejectWithValue }) => {
        try {
            const response = await chapter_question_update(data)
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Cannot Delete!" });
        }
    }
)

export const delete_question = createAsyncThunk(
    'subject/chapter/delete_question',
    async (data, { rejectWithValue }) => {
        try {
            const response = await chapter_question_delete(data)
            return response.data
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Cannot Delete!" });
        }
    }
)

export const getAllSubjects = createAsyncThunk(
  'subject/allSubject/list',
  async (data, { rejectWithValue }) => {
    try {
      const response = await get_all_subjects(data);
      
      // If API returns status 'error', reject with payload
      if (response.status === 'error') {
        return rejectWithValue(response);
      }

      // Otherwise return the data
      return response;
    } catch (error) {
      console.log("dd", error);
      return rejectWithValue(error.message);
    }
  }
);


export const getFilteredSubjects = createAsyncThunk(
    'subject/filterSubject/list',
    async (data, { rejectWithValue }) => {
        try {
            const response = await get_filtered_subjects(data);
            return response;
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
        }
    }
)



// Filter Subject
export const getfilterSubjects = createAsyncThunk(
  'subject/filter/list',
  async (data, {rejectWithValue}) => {
    try {
      const response = await get_all_subjects(data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
    }
  }
)




export const question_create = createAsyncThunk(
    'subject/question/create',
    async (data, { rejectWithValue }) => {
        try {
            const response = await create_question(data);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
        }
    }
)

export const deleteSubject = createAsyncThunk(
    'subject/delete',
    async (id, { rejectWithValue }) => {
        try {
            const response = await deactivate_subject_api(id)
            return response
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Cannot Delete!" });
        }
    }
)


export const subjectCreate = createAsyncThunk(
    'subject/create',
    async (data, { rejectWithValue }) => {
        try {
            const response = await create_subject(data);
            return response.data
        } catch (error) {
            console.error("Error:", error);
            return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
        }
    }
);

export const subjectUpdate = createAsyncThunk(
    'subject/create',
    async (data, { rejectWithValue }) => {
        try {
            const response = await update_subject(data);
            return response
        } catch (error) {
            console.error("Error:", error);
            return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
        }
    }
);

export const chapterCreate = createAsyncThunk(
    'subject/chapter',
    async (data, { rejectWithValue }) => {
        try {
            const response = await create_chapter(data); // Call API to create chapter
            return response.data;
        } catch (error) {
            console.error("Error:", error);
            return rejectWithValue(error.data?.message || { message: "Something went wrong!" });
        }
    }
);


// clone Q&A


export const clone_QC = createAsyncThunk(
  'subject/cloneQC',
  async (data,{rejectWithValue}) => {
    try {
      const response = await clone_question_collection(data);
      return response.data;
    } catch (error) {
      console.log("error", error)
      return rejectWithValue(error?.data?.message || { message: "Something went wrong!" });
    }
  }
)


export const check_for_question_collection = createAsyncThunk(
  'subject/checkQC',
  async (data,{rejectWithValue}) => {
    try {
      const response = await has_question_collection(data);
      return response.data;
    } catch (error) {
      console.log("error", error)
      return rejectWithValue(error?.data?.message || { message: "Something went wrong!" });
    }
  }
)


export const deleteChapterQuestion = createAsyncThunk(
  "chapterQuestion/delete",
  async (id, { rejectWithValue }) => {
    try {
      const response = await deleteChapterQuestionApi(id);
      return response; // or response depending on handleApiCall
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


export const question_create_teacher_cordinator = createAsyncThunk(
    'subject/question/create/coordinator',
    async (data, { rejectWithValue }) => {
        try {
            const response = await create_question_coordinator(data);
            return response;
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
        }
    }
)


export const clone_QC_Cordinator = createAsyncThunk(
  'subject/cloneQC',
  async (data,{rejectWithValue}) => {
    try {
      const response = await clone_question_collection_coordinator_api(data);
      return response.data;
    } catch (error) {
      console.log("error", error)
      return rejectWithValue(error?.data?.message || { message: "Something went wrong!" });
    }
  }
)


export const check_for_question_collection_coordinator = createAsyncThunk(
  'subject/checkQC',
  async (data,{rejectWithValue}) => {
    try {
      const response = await has_question_collection_coordinator(data);
      return response.data;
    } catch (error) {
      console.log("error", error)
      return rejectWithValue(error?.data?.message || { message: "Something went wrong!" });
    }
  }
)



export const chapter_question_answer_coordinator = createAsyncThunk(
    'subject/chapter_question_answer',
    async ({ page, limit, search }, { rejectWithValue }) => {
        try {
            const response = await chapter_question_answer_list_coordinator_api(page, limit, search);
            return response;
        } catch (error) {
            return rejectWithValue(error.response?.data || { message: "Something went wrong!" });
        }
    }
)


export const deleteChapterQuestionCoordinator = createAsyncThunk(
  "chapterQuestion/delete",
  async (id, { rejectWithValue }) => {
    try {
      const response = await deleteChapterQuestionCoordinatorApi(id);
      return response; // or response depending on handleApiCall
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);


const syllabusSlice = createSlice({
    name: "syllabus",
    initialState: {
        questionListLoading: false,
        questions: null,
        questionListError: null,
        questionDetailLoading: false,
        questionDetails: null,
        questionDetailError: null,
        questionLoading: false,
        questionError: null,
        uploadedQuestions: null,
        deleteQuestionLoading: false,
        deleteQuestion: null,
        deleteQuestionError: null,
        deleteSubjectLoading: false,
        deleteSubjectError: null,
        deleteSubject: null,
        subjectsLoading: false,
        subjects: [],
        subjectsError: null,
        subjectsFilteredLoading: false,
        filteredSubjects: [],
        subjectsFilteredError: null,
        createSubjectLoading: false,
        createSubject: null,
        createSubjectError: null,
        createChapterLoading: false,
        createChapter: null,
        createChapterError: null,
          currentPage: 1,
  totalPages: 0,
  totalSubjects: 0,
  questionTeacherCoordinatorLoading: false,
questionTeacherCoordinatorError: null,
questionTeacherCoordinatorData: null,

        
    },
    extraReducers: (builder) => {
        builder
            .addCase(chapter_question_answer.pending, (state) => {
                state.questionListLoading = true,
                    state.questions = null,
                    state.questionListError = null
            })
            .addCase(chapter_question_answer.fulfilled, (state, action) => {
                state.questionListLoading = false
                state.questions = action.payload
                state.questionListError = null
            })
            .addCase(chapter_question_answer.rejected, (state, action) => {
                state.questionListLoading = false
                state.questions = null
                state.questionListError = action.payload || "Something went wrong"
            })
            // .addCase(chapter_question_answer_detail.pending, (state) => {
            //     state.questionDetailLoading = true;
            //     state.questionDetails = [];
            //     state.questionDetailError = null;
            // })
            // .addCase(chapter_question_answer_detail.fulfilled, (state, action) => {
            //     state.questionDetailLoading = false;
            //     state.questionDetails = action.payload;
            //     state.questionDetailError = true;

            // })
            // .addCase(chapter_question_answer_detail.rejected, (state, action) => {
            //     state.questionDetailLoading = false;
            //     state.questionDetails = [];
            //     state.questionDetailError = action.payload || 'Failed to fetch question details';
            // })
            // chapter_question_answer_detail (newly added)
            .addCase(chapter_question_answer_detail.pending, (state) => {
                state.questionDetailLoading = true;
                state.questionDetails = [];
                state.questionDetailError = null;
            })
            .addCase(chapter_question_answer_detail.fulfilled, (state, action) => {
                state.questionDetailLoading = false;
                state.questionDetails = action.payload;
                state.questionDetailError = true;
            
            })
            .addCase(chapter_question_answer_detail.rejected, (state, action) => {
                state.questionDetailLoading = false;
                state.questionDetails = [];
                console.log("error", action.payload)
                state.questionDetailError = action.payload || 'Failed to fetch question details';
            })
            // .addCase(update_question.pending, (state) => {
            //     state.updateQuestionLoading = true
            //     state.updateQuestion = null
            //     state.updateQuestionError = null
            // })
            // .addCase(update_question.fulfilled, (state, action) => {
            //     state.updateQuestionLoading = false
            //     state.updateQuestion = action.payload
            //     state.updateQuestionError = null
            // })
            // .addCase(update_question.rejected, (state, action) => {
            //     state.updateQuestionLoading = false
            //     state.updateQuestion = null
            //     state.updateQuestionError = action.payload
            // })
             .addCase(update_question.pending, (state) => {
                    state.updateQuestionLoading = true
                    state.updateQuestion = null
                    state.updateQuestionError = null
                })
                .addCase(update_question.fulfilled, ( state, action ) => {
                    state.updateQuestionLoading = false
                    state.updateQuestion = action.payload
                    state.updateQuestionError = null
                })
                .addCase(update_question.rejected, (state, action) => {
                    state.updateQuestionLoading = false
                    state.updateQuestion = null
                    state.updateQuestionError = action.payload
                })
            .addCase(delete_question.pending, (state) => {
                state.deleteQuestionLoading = true
                state.deleteQuestion = null
                state.deleteQuestionError = null
            })
            .addCase(delete_question.fulfilled, (state, action) => {
                state.deleteQuestionLoading = false
                state.deleteQuestion = action.payload
                state.deleteQuestionError = null
            })
            .addCase(delete_question.rejected, (state, action) => {
                state.deleteQuestionLoading = false
                state.deleteQuestion = null
                state.deleteQuestionError = action.payload
            })
            .addCase(question_create.pending, (state) => {
                state.questionLoading = true;
                state.questionError = null;
                state.uploadedQuestions = null;
            })
            .addCase(question_create.fulfilled, (state, action) => {
                state.questionLoading = false;
                state.uploadedQuestions = action.payload;
            })
            .addCase(question_create.rejected, (state, action) => {
                state.uploadedQuestions = null;
                state.questionLoading = false;
                state.questionError = action.payload?.message || 'Failed to delete Subject';
            })
            .addCase(deleteSubject.pending, (state) => {
                state.deleteSubjectLoading = true;
                state.deleteSubjectError = null;
            })
            .addCase(deleteSubject.fulfilled, (state, action) => {
                state.deleteSubjectLoading = false;
                state.deleteSubject = action.payload;
            })
            .addCase(deleteSubject.rejected, (state, action) => {
                state.deleteSubjectLoading = false;
                state.deleteSubjectError = action.payload?.message || 'Failed to delete Subject';
            })
            .addCase(getAllSubjects.pending, (state) => {
                state.subjectsLoading = true;
                state.subjectsError = null;
            })
          .addCase(getAllSubjects.fulfilled, (state, action) => {
  state.subjectsLoading = false;

  if (action.payload.status === 'error' || action.payload.statusCode === 404) {
    state.subjects = [];
    state.filteredSubjects = [];
    state.subjectsError = action.payload.message || "No subjects found";
  } else {
    state.subjects = action.payload.data || [];
    state.filteredSubjects = action.payload.data || [];
    state.totalPages = action.payload.totalPages || 0;
    state.subjectsError = null;
  }
})
.addCase(getAllSubjects.rejected, (state, action) => {
  state.subjectsLoading = false;
  state.subjects = [];
  state.filteredSubjects = [];
  state.subjectsError = action.payload || 'Failed to fetch subjects';
})

            .addCase(getFilteredSubjects.pending, (state) => {
  state.subjectsFilteredLoading = true;
  state.subjectsFilteredError = null;
})
.addCase(getFilteredSubjects.fulfilled, (state, action) => {
  state.subjectsFilteredLoading = false;
  state.filteredSubjects = action.payload?.data || [];
  state.currentPage = action.payload?.currentPage || 1;
  state.totalPages = action.payload?.totalPages || 0;
  state.totalSubjects = action.payload?.totalSubjects || 0;
  state.subjectsFilteredError = null;
})
.addCase(getFilteredSubjects.rejected, (state, action) => {
  state.subjectsFilteredLoading = false;
  state.filteredSubjects = [];
  state.subjectsFilteredError = action.payload?.message || "Failed to fetch subjects";
})
            .addCase(getfilterSubjects.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(getfilterSubjects.fulfilled, (state, action) => {
                state.loading = false;
                state.subject = action.payload; // Corrected property name
            })
            
            .addCase(getfilterSubjects.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload?.message || 'Failed to render filterSubjects';
            })
            .addCase(subjectCreate.pending, (state) => {
                state.createSubjectLoading = true;
                state.createSubjectError = null;
            })
            .addCase(subjectCreate.fulfilled, (state, action) => {
                state.createSubjectLoading = false;
                console.log("action", action)
                state.createSubject = action.payload; // Corrected property name
            })
            .addCase(subjectCreate.rejected, (state, action) => {
                state.createSubjectLoading = false;
                state.createSubjectError = action.payload?.message || 'Failed to create subject';
            })
            .addCase(chapterCreate.pending, (state) => {
                state.createChapterLoading = true;
                state.createChapterError = null;
            })
            .addCase(chapterCreate.fulfilled, (state, action) => {
                state.createChapterLoading = false;
                state.createChapter = action.payload;
            })
            .addCase(chapterCreate.rejected, (state, action) => {
                state.createChapterLoading = false;
                state.createChapterError = action.payload || 'Failed to create subject';
            }).addCase(question_create_teacher_cordinator.pending, (state) => {
    state.questionTeacherCoordinatorLoading = true;
    state.questionTeacherCoordinatorError = null;
})

.addCase(question_create_teacher_cordinator.fulfilled, (state, action) => {
    state.questionTeacherCoordinatorLoading = false;
    state.questionTeacherCoordinatorData = action.payload;
})

.addCase(question_create_teacher_cordinator.rejected, (state, action) => {
    state.questionTeacherCoordinatorLoading = false;
    state.questionTeacherCoordinatorError = action.payload?.message || "Failed to create question";
})

    }
})

export default syllabusSlice.reducer