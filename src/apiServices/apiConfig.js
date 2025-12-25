import axios from 'axios'
import { API_ENDPOINTS } from './apiService'


const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  headers: {
    'Cache-Control': 'no-cache'
  }
})

const loginApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  headers: {
    'Cache-Control': 'no-cache'
  }
});


const isAuthRequest = (url) => {
  return url.includes("/login") || url.includes("/register")
};

const handleApiCall = async (method, url, data = null, headers = {}) => {
  try {
    const config = { method, url, headers };
    if (method === "POST" || method === "PUT") {
      config.data = data;
    }
    if (method === "DELETE") {
      config.data = null;
    }

    const apiInstance = isAuthRequest(url) ? loginApi : api;
    const response = await apiInstance(config);
    return response.data;
  } catch (error) {
    const errorObj = {
      status: 'error',
      data: error.response?.data || null,
      error: error.response?.data?.error,
      message: error.response?.data?.message || error.message,
      statusCode: error.response?.status || 500
    };
    const currentPath = window.location.pathname;

    const safePaths = new Set([
      "/",
      "/login",
      "/change",
      "/register",
      "/forgot-password",
      "/login-with-otp",
      "/login-with-otp/otp",
      "/terms-condition",
      "/confirm-account",
      "/login/customer_support",
      
    ]);

    const isSafePath = (path) => {
      return safePaths.has(path) || path.startsWith("/upload/");
    };

    const path = window.location.pathname;

    if (error.response?.data?.forceLogout && !isSafePath(path)) {
      window.location.href = "/login";
    }


    if (error.response?.data?.networkError) {
      return {
        status: 'error',
        message: 'Network is too slow',
        statusCode: 503
      }
    }
    throw errorObj;
  }
};


export const liveClassCount = async (data) => {
  const { method, url } = API_ENDPOINTS.LIVE_CLASS_COUNT;
  return await handleApiCall(method, url, data);
}

export const teacherliveClassCount = async ({ teacherId: teacherId }) => {
  const { method, url } = API_ENDPOINTS.TEACHER_LIVE_CLASS_COUNT;
  return await handleApiCall(method, url, { teacherId: teacherId });
}

export const login_teacher = async (data) => {
  const { method, url } = API_ENDPOINTS.LOGIN;
  return await handleApiCall(method, url, data)
}

export const sidebar_for_user = async (data) => {
  const { method, url } = API_ENDPOINTS.MENUBAR_FOR_USER;
  return await handleApiCall(method, url, data);
};

export const getUserStatus = async () => {
  const { method, url } = API_ENDPOINTS.GET_USER_STATUS;
  return await handleApiCall(method, url);
};

export const temp_login = async (data) => {
  const { method, url } = API_ENDPOINTS.TEMP_CONFIRM_LOGIN;
  return await handleApiCall(method, url, data)
}

export const logoutApi = async () => {
  const { method, url } = API_ENDPOINTS.LOGOUT_TEACHER;
  return await handleApiCall(method, url, {})
}

export const chapter_question_answer_list = async (page, limit, search) => {
  const { method, url } = API_ENDPOINTS.CHAPTER_QUESTION_ANSWER_LIST;
  return await handleApiCall(method, `${url}?page=${page}&limit=${limit}&search=${search}`);
}

export const chapter_question_answer_details = async (id, page, limit, search) => {
  const { method, url } = API_ENDPOINTS.CHAPTER_QUESTION_ANSWER_DETAILS;
  return await handleApiCall(method, `${url}/${id}?page=${page}&limit=${limit}&search=${search}`);

}

export const chapter_question_update = async (data) => {
  const { method, url } = API_ENDPOINTS.CHAPTER_QUESTION_UPDATE;
  return await handleApiCall(method, url, data);
}

export const chapter_question_delete = async (data) => {
  const { method, url } = API_ENDPOINTS.CHAPTER_QUESTION_DELETE;
  return await handleApiCall(method, url, data);
}

export const get_all_subjects = async (data) => {
  const { method, url } = API_ENDPOINTS.VIEW_SYLLABUS;
  return await handleApiCall(method, url, data)
}

export const get_filtered_subjects = async (data) => {
  const { method, url } = API_ENDPOINTS.FILTERED_SYLLABUS;
  return await handleApiCall(method, url, data)
}


export const create_question = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_QUESTION;
  return await handleApiCall(method, url, data);
}

export const get_syllabus = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_SYLLABUS;
  return await handleApiCall(method, url, data);
}

export const get_syllabus_superadmin = async (data) => {
  const { method, url } = API_ENDPOINTS.SUPERADMIN_SYLLABUS;
  return await handleApiCall(method, url, data);
}

export const getStudentBoardApi = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_BOARD_LIST;
  return await handleApiCall(method, url);
};

export const getStudentGradeApi = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_GRADE_LIST;
  return await handleApiCall(method, url);
};

export const deleteSyllabus = async (subjectId) => {
  const { method, url } = API_ENDPOINTS.DELETE_SYLLABUS;
  const deleteUrl = `${url}/${subjectId}`;
  return await handleApiCall(method, deleteUrl);
};


export const create_subject = async (data) => {
  const { method, url } = API_ENDPOINTS.ADD_SUBJECT;
  return await handleApiCall(method, url, data)
};

export const create_chapter = async (data) => {
  const { method, url } = API_ENDPOINTS.ADD_CHAPTER;
  return await handleApiCall(method, url, data)
}

export const get_stream = async () => {
  const { method, url } = API_ENDPOINTS.STUDENT_GET_STREAM
  return await handleApiCall(method, url)
}

export const get_group = async (data) => {
  const { method, url } = API_ENDPOINTS.STUDENT_GET_GROUPS
  return await handleApiCall(method, url, data)
}


export const get_filter_subject_superadmin = async (data) => {
  const { method, url } = API_ENDPOINTS.VIEW_SYLLABUS;
  return await handleApiCall(method, url, data)
}

export const update_subject = async (data) => {
  const { method, url } = API_ENDPOINTS.SUBJECT_UPDATE;
  return await handleApiCall(method, url, data)
};

export const get_all_chapters = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_ALL_CHAPTERS;
  return await handleApiCall(method, url, data)
};


export const has_question_collection = async (data) => {
  const { method, url } = API_ENDPOINTS.CHECK_HAS_QUESTION_COLLECTIONS;
  return await handleApiCall(method, url, data);
}

export const clone_question_collection = async (data) => {
  const { method, url } = API_ENDPOINTS.CLONE_QUESTION_COLLECTION;
  return await handleApiCall(method, url, data);
}

// Live Class

export const create_meetings = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_MEETINGS;
  return await handleApiCall(method, url, data)
}

export const get_meetings = async () => {
  const { method, url } = API_ENDPOINTS.GET_MEETINGS;
  return await handleApiCall(method, url)
}

export const join_meeting = async (data) => {
  const { method, url } = API_ENDPOINTS.JOIN_MEETING;
  const formattedUrl = `${url}?meetingId=${data.meetingId}`
  return await handleApiCall(method, formattedUrl)
}



// profile update
export const profile_update = async (data) => {
  const { method, url } = API_ENDPOINTS.PROFILE_UPDATE;
  return await handleApiCall(method, url, data)
}

export const create_user_management = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_USER_MANAGEMENT;
  return await handleApiCall(method, url, data)
}

export const get_user_management = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_USER_MANAGEMENT;
  return await handleApiCall(method, url, data)
}

export const get_one_user_management = async (id) => {
  const { method, url } = API_ENDPOINTS.GET_ONE_USER_MANAGEMENT;
  const getUrl = `${url}/${id}`; // now this becomes /auth/get-one-teacher-detail/68d7dee4...
  return await handleApiCall(method, getUrl);
};


export const delete_user_management = async (data) => {
  const { method, url } = API_ENDPOINTS.DELETE_USER_MANAGEMENT;
  return await handleApiCall(method, url, data);
}

export const update_user_management = async (teacherId, data) => {
  const { method, url } = API_ENDPOINTS.UPDATE_USER_MANAGEMENT;
  const updateUrl = `${url}/${teacherId}`;
  return await handleApiCall(method, updateUrl, data);
};

export const get_board_list = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_BOARDS_LIST;
  return await handleApiCall(method, url, data)
}

export const get_grade_list = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_GRADE_LIST;
  return await handleApiCall(method, url, data)
}

export const get_stream_list = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_STREAM_LIST;
  return await handleApiCall(method, url, data)
}

export const get_group_list = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_GROUP_LIST;
  return await handleApiCall(method, url, data)
}

export const get_subject_list = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_SUBJECTS_LIST;
  return await handleApiCall(method, url, data)
}



export const teacher_activity_create = async (data) => {
  const { method, url } = API_ENDPOINTS.TEACHER_ACTIVITY;
  return await handleApiCall(method, url, data)
}


export const teacher_activity_log = async (data) => {
  const { method, url } = API_ENDPOINTS.TEACHER_ACTIVITY_TABLE;
  return await handleApiCall(method, url, data)
}



export const teacher_live_class_history = async (data) => {
  const { method, url } = API_ENDPOINTS.TEACHER_LIVE_CLASS_HISTORY;
  return await handleApiCall(method, url, data)
}



export const role_list_api = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_ROLES_LIST;
  return await handleApiCall(method, url, data)
}




export const users_list_role_api = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_USERS_BY_ROLE;
  return await handleApiCall(method, url, data)
}



export const menus_list_role_api = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_MENUS_BY_ROLE;
  return await handleApiCall(method, url, data)
}



export const menus_list_user_api = async (data) => {
  const { method, url } = API_ENDPOINTS.MENUBAR_FOR_USER;
  return await handleApiCall(method, url, data)
}


export const menus_creation_user_api = async (data) => {
  const { method, url } = API_ENDPOINTS.ADD_MENU_FOR_USER;
  return await handleApiCall(method, url, data)
}



export const list_menu_functionality_api = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_MENU_FUNCTIONALITIES;
  return await handleApiCall(method, url, data)
}

export const add_menu_functionalities_api = async (data) => {
  const { method, url } = API_ENDPOINTS.ADD_FUNCTIONALITIES_TO_MENU;
  return await handleApiCall(method, url, data)
}



export const teacher_cordinator_live_class_history_api = async (data) => {
  const { method, url } = API_ENDPOINTS.TEACHER_CORDINATOR_LIVE_CLASS_HISTORY;
  return await handleApiCall(method, url, data)
}



export const teacher_cordinator_syllabus_activity = async (data) => {
  const { method, url } = API_ENDPOINTS.GET_ALL_ACTIVITIES
  return await handleApiCall(method, url, data)
}


export const deactivate_subject_api = async (data) => {
  const { method, url } = API_ENDPOINTS.DEACTIVATE_SUBJECT;
  return await handleApiCall(method, url, data)
}


export const deleteChapterQuestionApi = async (id) => {
  const { method, url } = API_ENDPOINTS.DELETE_QUESTION_CHAPTER;

  // Append the id to the URL
  const endpoint = `${url}/${id}`;

  return await handleApiCall(method, endpoint);
};


export const deleteChapterQuestionCoordinatorApi = async (id) => {
  const { method, url } = API_ENDPOINTS.DELETE_QUESTION_CHAPTER_COORDINATOR;

  // Append the id to the URL
  const endpoint = `${url}/${id}`;

  return await handleApiCall(method, endpoint);
};


export const forgot_password_otp_api = async (data) => {
  const { method, url } = API_ENDPOINTS.FORGOT_PASSWORD_OTP;
  return await handleApiCall(method, url, data)
}


export const forgot_password_otp_verify_api = async (data) => {
  const { method, url } = API_ENDPOINTS.FORGOT_PASSWORD_OTP_VERIFY;
  return await handleApiCall(method, url, data)
}



export const create_question_coordinator = async (data) => {
  const { method, url } = API_ENDPOINTS.CREATE_QUESTION_COORDINATOR;
  return await handleApiCall(method, url, data);
}



export const has_question_collection_coordinator = async (data) => {
  const { method, url } = API_ENDPOINTS.CHECK_HAS_QUESTION_COLLECTIONS_COORDINATOR;
  return await handleApiCall(method, url, data);
}


export const clone_question_collection_coordinator_api = async (data) => {
  const { method, url } = API_ENDPOINTS.CLONE_QUESTION_COLLECTION_COORDINATOR;
  return await handleApiCall(method, url, data);
}


export const chapter_question_answer_list_coordinator_api = async (page, limit, search) => {
  const { method, url } = API_ENDPOINTS.CHAPTER_QUESTION_ANSWER_LIST_COORDINATOR;
  return await handleApiCall(method, `${url}?page=${page}&limit=${limit}&search=${search}`);
}