export const API_ENDPOINTS = {
    LOGIN: {
        url: "/auth/login",
        method: "POST"
    },

    LIVE_CLASS_COUNT: {
        url: "/liveClass/liveclass-count",
        method: "POST"
    },

    TEACHER_LIVE_CLASS_COUNT: {
        url: "/liveClass/teacher-liveclass-count",
        method: "POST"
    },
    GET_USER_STATUS: {
        url: "/auth/getUserStatus",
        method: "GET"
    },

    MENUBAR_FOR_USER: {
        url: "/menu/get_menus_by_user",
        method: "POST",
    },

    TEMP_CONFIRM_LOGIN: {
        url: "/auth/temp-confirm-login",
        method: "POST"
    },

    LOGOUT_TEACHER: {
        url: "/auth/logout",
        method: "POST"
    },

    CHAPTER_QUESTION_ANSWER_LIST: {
        url: "/syllabus/getAllQuestions",
        method: "GET"
    },

    CHAPTER_QUESTION_ANSWER_DETAILS: {
        url: "/syllabus/getQuestionDetails",
        method: "GET"
    },

    CHAPTER_QUESTION_UPDATE: {
        url: "/syllabus/updateQuestion",
        method: "POST"
    },

    CHAPTER_QUESTION_DELETE: {
        url: "/syllabus/deleteQuestion",
        method: "POST"
    },

    VIEW_SYLLABUS: {
        url: "/syllabus/get-all-subjects",
        method: "POST"
    },

    FILTERED_SYLLABUS: {
        url: "/syllabus/get-filtered-subjects",
        method: "POST"
    },

    CREATE_QUESTION: {
        url: "/syllabus/upload-questions",
        method: "POST"
    },

    GET_SYLLABUS: {
        url: "/syllabus/getChapters",
        method: "POST"
    },

    STUDENT_BOARD_LIST: {
        url: "/list/board",
        method: "GET",
    },

    STUDENT_GRADE_LIST: {
        url: "/list/grade",
        method: "GET",
    },

    DELETE_SYLLABUS: {
        url: "/subjects/delete/:id",
        method: "POST"
    },

    ADD_SUBJECT: {
        url: "/syllabus/create-subject",
        method: "POST",
    },

    ADD_CHAPTER: {
        url: "/syllabus/create-chapter",
        method: "POST",
    },

    STUDENT_GET_STREAM: {
        url: "/syllabus/getStreams",
        method: "GET"
    },

    STUDENT_GET_GROUPS: {
        url: "/syllabus/getGroups",
        method: "POST"
    },

    SUBJECT_UPDATE: {
        url: "/syllabus/update-subject",
        method: "POST"
    },

    GET_ALL_CHAPTERS: {
        url: "syllabus/get-AllChapters",
        method: "POST"
    },

    CHECK_HAS_QUESTION_COLLECTIONS: {
        url: "/syllabus/hasQuestionCollection",
        method: "POST"
    },

    CLONE_QUESTION_COLLECTION: {
        url: "/syllabus/cloneQuestions",
        method: "POST"
    },




    // Live Class
    CREATE_MEETINGS: {
        url: "/liveClass/meeting",
        method: "POST"
    },
    GET_MEETINGS: {
        url: "/liveClass/meetings/teacher",
        method: "GET"
    },
    JOIN_MEETING: {
        url: "/liveClass/join/meeting",
        method: "GET"
    },

    // Profile
    PROFILE_UPDATE: {
        url: "/profile/edit-profile",
        method: "POST"
    },

    CREATE_USER_MANAGEMENT: {
        url: "/auth/register",
        method: "POST"
    },

    DELETE_USER_MANAGEMENT: {
        url: "/auth/delete-teacher",
        method: "POST"
    },

    UPDATE_USER_MANAGEMENT: {
        url: "/auth/update-register",
        method: "PUT"
    },

    GET_USER_MANAGEMENT: {
        url: "/list/teachers",
        method: "POST"
    },
    GET_ONE_USER_MANAGEMENT: {
        url: "/auth/get-one-teacher-detail",
        method: "GET"
    },
    GET_BOARDS_LIST: {
        url: "/list/board",
        method: "GET"
    },
    GET_GRADE_LIST: {
        url: "/list/grade",
        method: "GET"
    },
    GET_STREAM_LIST: {
        url: "syllabus/getStreams",
        method: "GET"
    },
    GET_GROUP_LIST: {
        url: "syllabus/getGroups",
        method: "POST"
    },
    GET_SUBJECTS_LIST: {
        url: "syllabus/get-filtered-subjects",
        method: "POST"
    },
    TEACHER_ACTIVITY:{
        url:"/auth/teacher/activity",
        method:"POST"
    },
     TEACHER_ACTIVITY_TABLE:{
        url:"/auth/teacher/activity/log",
        method:"POST"
    },
    TEACHER_LIVE_CLASS_HISTORY:{
        url:"/liveClass/meeting/history",
        method:"POST"
    },
GET_ROLES_LIST:{
    url:"/menu/get_role_list",
    method:"POST"
},
GET_USERS_BY_ROLE:{
    url:"/menu/get-user-by-role",
    method:"POST"
},
GET_MENUS_BY_ROLE:{
    url:"/menu/get-menu-by-role",
    method:"POST"
},

MENUBAR_FOR_USER: {
        url: "/menu/get_menus_for_user",
        method: "POST",
    },
    ADD_MENU_FOR_USER:{
        url:"/menu/add_menu_for_user",
        method:"POST"
    },
    GET_MENU_FUNCTIONALITIES:{
        url:"/menu/list-menu-functionalities",
        method:"POST"
    },
    ADD_FUNCTIONALITIES_TO_MENU:{
        url:"/menu/add_functionality_for_user",
        method:"POST"
    },
    TEACHER_CORDINATOR_LIVE_CLASS_HISTORY:{
        url:"/liveClass/meeting/history-cordinator",
        method:"POST"
    },



      GET_ALL_ACTIVITIES: {
        url: "syllabus/get-AllActivites",
        method: "POST"
    },

    DEACTIVATE_SUBJECT:{
        url:"/syllabus/deactivate_subjects",
        method:"POST"
    },
    DELETE_QUESTION_CHAPTER:{
        url:"/syllabus/chapter_questions_answers_delete",
        method:"GET"
    },
    FORGOT_PASSWORD_OTP:{
        url:"/auth/forgot-password",
        method:"POST"
    },
     FORGOT_PASSWORD_OTP_VERIFY:{
        url:"/auth/confirm-forgot-password",
        method:"POST"
    },
    CREATE_QUESTION_COORDINATOR:{
        url:"/syllabus/coordinator-upload-questions",
        method:"POST"
    },
    CHECK_HAS_QUESTION_COLLECTIONS_COORDINATOR: {
        url: "/syllabus/hasQuestionCollection-coordinator",
        method: "POST"
    },
    CLONE_QUESTION_COLLECTION_COORDINATOR:{
        url:"/syllabus/cloneQuestions-coordinator",
        method:"POST"
    },

    CHAPTER_QUESTION_ANSWER_LIST_COORDINATOR: {
        url: "/syllabus/getAllQuestions-coordinator",
        method: "GET"
    },
     DELETE_QUESTION_CHAPTER_COORDINATOR:{
        url:"/syllabus/coordinator_chapter_questions_answers_delete",
        method:"GET"
    }


}