import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Teacher_Register from "../auth/register.jsx";
import Teacher_Dashboard from "../pages/dashboard/dashboard.jsx";
import Teacher_Profile from "../pages/profile/view_profile.jsx";
import Change_Password_Screen from "../auth/change_password.jsx";
import Teacher_Email from "../auth/mail_enter_screen.jsx";
import Live_History from "../pages/live_history/live_history.jsx";
import Syllabus_Activity from "../pages/syllabus_activity/syllabus_activity.jsx";
import Login_Activity from "../pages/login_activity/login_activity.jsx";
import Manage_User_Menu_Permissions from "../pages/user_permission/manage_user_menu_permissions.jsx";
import PublicRoute from "../publicRoute.jsx";
import ProtectedRoute from "../protectedRoute.jsx";
import Teacher_Login from "../auth/login.jsx";
import Question_Answer from "../pages/syllabus/q&a.jsx";
import View_Detail from "../pages/syllabus/q&A_detail_view.jsx";
import NotFoundPage from "../NotFoundPage.jsx";
import Add_Question_Answer from "../pages/syllabus/q&a_add.jsx";
import Syllabus_Management from "../pages/syllabus/syllabus.jsx";
import Add_Syllabus from "../pages/syllabus/syllabus_add.jsx";
import Add_chapter from "../pages/syllabus/chapter_add.jsx";
import Question_Answer_Clone from "../pages/syllabus/q&a_clone.jsx";
import Edit_Syllabus from "../pages/syllabus/syllabus_edit.jsx";
import Chapter_Management from "../pages/syllabus/chapters.jsx";
import Live_Class from "../pages/live_class/live_class.jsx";
import Live_Class_Schedule from "../pages/live_class/live_class_schedule.jsx";
import Add_User_Management from "../pages/user_management/add_user_management.jsx";
import User_Management from "../pages/user_management/user_management.jsx";
import Update_User_Management from "../pages/user_management/update_user_management.jsx";
import Live_class_history from "../pages/live_class/live_class_history.jsx";
import Teacher_Profile_New from "../pages/profile/teacher_profile_new.jsx";
import Edit_menu_functionality from "../pages/user_permission/user_edit_menu_functionality.jsx";
import Syllabus_Management_Cordinator from "../pages/syllabus/syllabus_teacher_cordinator.jsx";
import Add_Syllabus_Cordinator from "../pages/syllabus/syllabus_add_cordinator.jsx";
import Add_chapter_Cordinator from "../pages/syllabus/chapter_add_cordinator.jsx";
import Edit_Syllabus_Cordinator from "../pages/syllabus/syllabus_edit_cordinator.jsx";
import Teacher_List from "../pages/login_activity/teacher_list.jsx";
import Login_Activity_Detail from "../pages/login_activity/login_activity_detail.jsx";
import Add_Question_Answer_Coordinator from "../pages/syllabus/q&a_add_coordinator.jsx";
import Question_Answer_Clone_Coordinator from "../pages/syllabus/q&a_clone_coordinator.jsx";
import Question_Answer_Coordinator from "../pages/syllabus/q&a_coordinator.jsx";

const AppRoute = () => {
  return (
    <Routes>
      <Route path="*" element={<NotFoundPage />} />

      <Route element={<PublicRoute />}>
        <Route path="/change" element={<Change_Password_Screen />} />
        <Route path="/" element={<Teacher_Login />} />
        <Route path="/login" element={<Teacher_Login />} />
        <Route path="/register" element={<Teacher_Register />} />
      </Route>

      {/* Teacher Routes */}

      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Teacher_Dashboard />} />
      </Route>

      {/* End of Teacher Routes */}

      <Route path="/teacher-dashboard" element={<Teacher_Dashboard />} />
      <Route path="/change-password" element={<Change_Password_Screen />} />
      <Route path="/login-activity" element={<Login_Activity />} />
      <Route path="/live-class" element={<Live_Class />} />
      <Route
        path="/live-class-calender/schedule"
        element={<Live_Class_Schedule />}
      />
      <Route path="/live-class/history" element={<Live_class_history />} />
      <Route
        path="/academic-coordinator/user-management/add"
        element={<Add_User_Management />}
      />
      <Route
        path="/academic-coordinator/user-management"
        element={<User_Management />}
      />

      <Route
        path="/academic-coordinator/user-management/add"
        element={<Add_User_Management />}
      />
      <Route
        path="/academic-coordinator/user-management/update/:id"
        element={<Update_User_Management />}
      />

      {/* <Route path="/dashboard" element={<ProtectedRoute element={<Teacher_Dashboard />} />} /> */}
      {/* <Route path="/syllabus/chapter" element={<ProtectedRoute element={<Teacher_Dashboard />} />} /> */}
      {/* <Route path="/academic-coordinator/profile" element={<Teacher_Profile />} /> */}

      {/* Syllabus Routes */}
      {/* <Route path="/syllabus/q&a" element={<ProtectedRoute element={<Question_Answer />} />} /> */}
      {/* <Route path="/syllabus/q&a/view" element={<View_Detail />} /> */}
      {/* <Route path="/syllabus/Q&a/add_q&a" element={<Add_Question_Answer />} /> */}
      <Route path="/syllabus/add_syllabus" element={<Add_Syllabus />} />
      <Route path="/syllabus/add_chapter" element={<Add_chapter />} />
      <Route path="/sylabus/edit_syllabus" element={<Edit_Syllabus />} />

      {/* Q&A */}
      <Route path="/Q&a/add_q&a" element={<Add_Question_Answer />} />
      <Route path="/Q&a/clone" element={<Question_Answer_Clone />} />
      <Route path="/Q&a/view_q&a" element={<Question_Answer />} />
      <Route path="/Q&a/view" element={<View_Detail />} />
      {/* <Route path="/superadmin/Q&a/add_q&a" element={<Add_Question_Answer />} />
            <Route
                path="/superadmin/Q&a/:id"
                element={<Detail_View_Question_Answer />}
            />
            <Route path="/superadmin/Q&a/view" element={<View_Detail />} />

            <Route path="/superadmin/art_drawing" element={<Art_Drawings />} /> */}

      {/* Depreciated Routes */}

      <Route path="/syllabus" element={<Syllabus_Management />} />

      {/* End of depreciated routes */}

      {/* Chapter Routes */}

      {/* <Route path="/syllabus/chapter" element={<ProtectedRoute element={<Chapter_Management />} />} /> */}

      {/* <Route path="/syllabus/edit_syllabus"element={<Add_chapter />} /> */}

      {/* Academic Coordinator ROutes */}

      <Route element={<ProtectedRoute />}>
        <Route
          path="/academic-coordinator/dashboard"
          element={<Teacher_Dashboard />}
        />
        <Route
          path="/academic-coordinator/user-permission/user-add-menu"
          element={<Manage_User_Menu_Permissions />}
        />
        <Route
          path="/academic-coordinator/live-class"
          element={<Live_History />}
        />
        <Route
          path="/academic-coordinator/syllabus-activity"
          element={<Syllabus_Activity />}
        />
        <Route
          path="/academic-coordinator/login-activity"
          element={<Login_Activity />}
        />
        <Route
          path="/academic-coordinator/profile"
          element={<Teacher_Profile />}
        />
        <Route
          path="/academic-coordinator/user-permission/user-add-functionality"
          element={<Edit_menu_functionality />}
        />
        <Route
          path="/academic-coordinator/syllabus"
          element={<Syllabus_Management_Cordinator />}
        />

        <Route
          path="/academic-coordinator/syllabus/add_syllabus"
          element={<Add_Syllabus_Cordinator />}
        />

        <Route
          path="/academic-coordinator/syllabus/add_chapter"
          element={<Add_chapter_Cordinator />}
        />

        <Route
          path="/academic-coordinator/syllabus/edit_syllabus"
          element={<Edit_Syllabus_Cordinator />}
        />

        <Route
          path="/academic-coordinator/teacher_list"
          element={<Teacher_List />}
        />
        <Route
          path="/academic-coordinator/login_activity_detail"
          element={<Login_Activity_Detail />}
        />

        <Route path="/teacher/profile" element={<Teacher_Profile_New />} />
        <Route path="/Q&a/add_q&a_coordinator" element={<Add_Question_Answer_Coordinator/>}/>
         <Route path="/Qa/clone_coordinator" element={<Question_Answer_Clone_Coordinator/>} />
          <Route path="/Q&a/view_q&a_coordinator" element={<Question_Answer_Coordinator/>} />
      </Route>

      {/* End of Academic Coordinator ROutes */}
    </Routes>
  );
};

export default AppRoute;
