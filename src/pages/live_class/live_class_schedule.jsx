import React, { useEffect, useState } from "react";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import Navbar from "../../layouts/navbar.jsx";
import "../../assets/styles/dashboard.css";
import { live_class_validationSchema } from "../../utils/validationSchema.js";
import { useFormik } from "formik";
import { useAuth } from "../../hooks/authController.jsx";
import Select from "react-select";
import { sweetError, sweetLoading, sweetSuccess } from "../../utils/sweetAlert.js";
import { useSelector, useDispatch } from "react-redux";
import { create_meeting_thunk, reset_state } from "../../redux/slice/liveClassSlice.js";
import { useNavigate } from "react-router-dom";

function Live_Class_Schedule() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);
  const { user } = useAuth();

  const [subject, setSubject] = useState([]);
  const [availableSubjects, setAvailableSubjects] = useState([]);
  // const [availableChapters, setAvailableChapters] = useState([]);
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);

  const { error, success } = useSelector((state) => state.liveClass);

  const formik = useFormik({
    initialValues: {
      topic: '',
      subject: '',
      subjectId: '',
      // chapterId: '',
      boardId: '',
      grade: '',
      gradeId: '',
      startDate: '',
      startTime: '',
    },
    validationSchema: live_class_validationSchema,
    onSubmit: (values) => {
      sweetLoading();
      dispatch(create_meeting_thunk(values));
    }
  });

  const custom_react_select_Styles = {
    control: (base, state) => ({
      ...base,
      backgroundColor: "#fff",
      borderColor: state.isFocused ? "#86b7fe" : "#ced4da",
      boxShadow: state.isFocused ? "0 0 0 0.2rem rgba(13,110,253,.25)" : "none",
      borderRadius: "0.375rem",
      minHeight: "38px",
      outline: "none !important",
      border: state.isFocused
        ? "1px solid #86b7fe !important"
        : "1px solid #ced4da !important",
      "&:hover": {
        borderColor: "#86b7fe",
      },
    }),
    input: (base) => ({
      ...base,
      padding: "0px",
      boxShadow: "none !important",
      outline: "none !important",
      border: "none !important",
      backgroundColor: "transparent !important",
      "& input": {
        outline: "none !important",
        boxShadow: "none !important",
        border: "none !important",
      },
    }),
    container: (base) => ({
      ...base,
      outline: "none !important",
      boxShadow: "none !important",
    }),
    valueContainer: (base) => ({
      ...base,
      outline: "none !important",
      boxShadow: "none !important",
    }),
    singleValue: (base) => ({
      ...base,
      outline: "none !important",
    }),
    indicatorSeparator: () => ({ display: "none" }),
    menu: (base) => ({
      ...base,
      zIndex: 9999,
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "#e9ecef" : "#fff",
      color: "#212529",
      cursor: "pointer",
    }),
  };

  const handleGradeChange = (selected) => {
    const gradeId = selected?.value || "";
    console.log("grade id", gradeId)
    console.log("subjects", subject)
    const selectedGradeData = subject.find(
      (item) => item.grade._id === gradeId
    );

    if (selectedGradeData) {
      setSelectedGrade(selectedGradeData);
      console.log("selected grade", selectedGrade)
      setAvailableSubjects(selectedGradeData.subject);
      // setAvailableChapters([]);
      setSelectedSubject(null);

      formik.setFieldValue("gradeId", gradeId);
      formik.setFieldValue("grade", selectedGradeData.grade.grade_name);
      formik.setFieldValue("subjectId", "");
      formik.setFieldValue("subject", "");
      formik.setFieldValue("chapterId", "");
      formik.setFieldValue("chapter", "");
    } else {
      setSelectedGrade(null);
      setAvailableSubjects([]);
      // setAvailableChapters([]);
      setSelectedSubject(null);

      formik.setFieldValue("gradeId", "");
      formik.setFieldValue("grade", "");
      formik.setFieldValue("subjectId", "");
      formik.setFieldValue("subject", "");
      formik.setFieldValue("chapterId", "");
      formik.setFieldValue("chapter", "");
    }
  };
  useEffect(() => {
    if(!user) return
  }, [user])

  const handleSubjectChange = (selectedOption) => {
    if (selectedOption) {
      const subjectId = selectedOption.value;
      const selectedSubjectData = availableSubjects.find(
        (subject) => subject._id === subjectId
      );

      if (selectedSubjectData) {
        setSelectedSubject(selectedSubjectData);
        
        // if (selectedSubjectData?.chapters?.length > 0) {
          // setAvailableChapters(selectedSubjectData.chapters);
          formik.setFieldValue("subjectId", subjectId);
          formik.setFieldValue("boardId", user?.board);
          formik.setFieldValue("subject", selectedSubjectData.title);
          // formik.setFieldValue("chapterId", "");
          // formik.setFieldValue("chapter", "");
        // } else {
        //   sweetError(`${selectedSubjectData.title} have No Chapters`);
        //   formik.setFieldValue("chapterId", "");
        //   formik.setFieldValue("chapter", "");
        // }
      }
    } else {
      setSelectedSubject(null);
      // setAvailableChapters([]);
      formik.setFieldValue("subjectId", "");
      formik.setFieldValue("subject", "");
      formik.setFieldValue("chapterId", "");
      formik.setFieldValue("chapter", "");
    }
  };

  const handleChapterChange = (selected) => {
    const chapterId = selected?.value || "";
    const selectedChapterData = availableChapters.find(
      (chapter) => chapter._id === chapterId
    );

    if (selectedChapterData) {
      formik.setFieldValue("chapterId", chapterId);
      formik.setFieldValue("chapter", selectedChapterData.chapterName);
    } else {
      formik.setFieldValue("chapterId", "");
      formik.setFieldValue("chapter", "");
    }
  };

  const handleDateChange = (e) => {
    const isoDate = e.target.value;
    if (!isoDate) {
      formik.setFieldValue("startDate", "");
      return;
    }
    const [year, month, day] = isoDate.split("-");
    const formattedDate = `${day}-${month}-${year}`;
    formik.setFieldValue("startDate", formattedDate);
  };

  useEffect(() => {
    if (user?.subjectHandled) {
      setSubject(user.subjectHandled);
    }
  }, [user]);

  useEffect(() => {
    if (success) {
      sweetSuccess();
      dispatch(reset_state());
      formik.setSubmitting(false);
      setTimeout(() => {
        navigate("/live-class");
      }, 1500);
    }
    if (error) {
      sweetError(error);
      dispatch(reset_state());
      formik.setSubmitting(false);
    }
  }, [success, error, navigate, dispatch, formik]);

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid py-4 mt-3">
            <h5 className="mb-3 fw-bold">Schedule</h5>

            <div>
              {/* Topic */}
              <div className="row mb-3">
                <label className="col-sm-2" style={{ fontSize: "14px" }}>
                  Topic <span className="text-danger">*</span>
                </label>
                <div className="col-sm-1 fw-bold d-flex align-items-center">:</div>
                <div className="col-sm-5">
                  <input
                    type="text"
                    name="topic"
                    placeholder="Enter Topic"
                    className="form-control"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.topic}
                  />
                  {formik.touched.topic && formik.errors.topic && (
                    <div className="invalid-feedback d-block">
                      {formik.errors.topic}
                    </div>
                  )}
                </div>
              </div>

              {/* Grade */}
              <div className="row mb-3">
                <label className="col-sm-2" style={{ fontSize: "14px" }}>
                  Grade <span className="text-danger">*</span>
                </label>
                <div className="col-sm-1 fw-bold d-flex align-items-center">:</div>
                <div className="col-sm-5">
                  <Select
                    styles={custom_react_select_Styles}
                    placeholder="Select Grade"
                    value={
                      subject
                        .map((item) => ({
                          value: item.grade._id,
                          label: item.grade.grade_name,
                        }))
                        .find((option) => option.value === formik.values.gradeId) || null
                    }
                    onChange={handleGradeChange}
                    options={subject.map((item) => ({
                      value: item.grade._id,
                      label: item.grade.grade_name,
                    }))}
                  />
                  {formik.touched.gradeId && formik.errors.gradeId && (
                    <div className="invalid-feedback d-block">
                      {formik.errors.gradeId}
                    </div>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="row mb-3">
                <label className="col-sm-2" style={{ fontSize: "14px" }}>
                  Subject <span className="text-danger">*</span>
                </label>
                <div className="col-sm-1 fw-bold d-flex align-items-center">:</div>
                <div className="col-sm-5">
                  <Select
                    styles={custom_react_select_Styles}
                    placeholder="Select Subject"
                    value={
                      availableSubjects
                        .map((subject) => ({
                          value: subject._id,
                          label: subject.title,
                        }))
                        .find((option) => option.value === formik.values.subjectId) || null
                    }
                    onChange={handleSubjectChange}
                    options={availableSubjects.map((subject) => ({
                      value: subject._id,
                      label: subject.title,
                    }))}
                    isDisabled={!selectedGrade}
                  />
                  {formik.touched.subjectId && formik.errors.subjectId && (
                    <div className="invalid-feedback d-block">
                      {formik.errors.subjectId}
                    </div>
                  )}
                </div>
              </div>

              {/* Chapter */}
              {/* <div className="row mb-3">
                <label className="col-sm-2" style={{ fontSize: "14px" }}>
                  Chapter
                </label>
                <div className="col-sm-1 fw-bold d-flex align-items-center">:</div>
                <div className="col-sm-5">
                  <Select
                    styles={custom_react_select_Styles}
                    placeholder="Select Chapter"
                    value={
                      availableChapters
                        .map((chapter) => ({
                          value: chapter._id,
                          label: chapter.chapterName,
                        }))
                        .find((option) => option.value === formik.values.chapterId) || null
                    }
                    onChange={handleChapterChange}
                    options={availableChapters.map((chapter) => ({
                      value: chapter._id,
                      label: chapter.chapterName,
                    }))}
                    isDisabled={!selectedSubject || availableChapters.length === 0}
                  />
                  {formik.touched.chapterId && formik.errors.chapterId && (
                    <div className="invalid-feedback d-block">
                      {formik.errors.chapterId}
                    </div>
                  )}
                </div>
              </div> */}

              {/* Start Date */}
              <div className="row mb-3">
                <label className="col-sm-2" style={{ fontSize: "14px" }}>
                  Start Date <span className="text-danger">*</span>
                </label>
                <div className="col-sm-1 fw-bold d-flex align-items-center">:</div>
                <div className="col-sm-5">
                  <input
                    type="date"
                    name="startDate"
                    min={new Date().toISOString().split("T")[0]}
                    className="form-control"
                    onChange={handleDateChange}
                    onBlur={formik.handleBlur}
                    value={
                      formik.values.startDate
                        ? formik.values.startDate.split("-").reverse().join("-")
                        : ""
                    }
                    style={{ width: "150px", fontSize: "14px" }}
                  />
                  {formik.touched.startDate && formik.errors.startDate && (
                    <div className="invalid-feedback d-block">
                      {formik.errors.startDate}
                    </div>
                  )}
                </div>
              </div>

              {/* Start Time */}
              <div className="row mb-3">
                <label className="col-sm-2" style={{ fontSize: "14px" }}>
                  Start Time <span className="text-danger">*</span>
                </label>
                <div className="col-sm-1 fw-bold d-flex align-items-center">:</div>
                <div className="col-sm-5">
                  <select
                    name="startTime"
                    className="form-control"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.startTime}
                    style={{ width: "150px", fontSize: "14px" }}
                  >
                    <option value="" disabled>Select Time</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="20:00">8:00 PM</option>
                  </select>
                  {formik.touched.startTime && formik.errors.startTime && (
                    <div className="invalid-feedback d-block">
                      {formik.errors.startTime}
                    </div>
                  )}

                  {formik.touched.startTime && formik.errors.startTime && (
                    <div className="invalid-feedback d-block">
                      {formik.errors.startTime}
                    </div>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-4 d-flex gap-3">
                <button
                  type="button"
                  onClick={formik.handleSubmit}
                  disabled={formik.isSubmitting}
                  style={{
                    padding: "10px 0",
                    width: "120px",
                    backgroundColor: "#06103B",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    fontSize: "14px",
                    fontWeight: "500"
                  }}
                >
                  {formik.isSubmitting ? "Updating..." : "Update"}
                </button>
                
                <button
                  type="button"
                  style={{
                    padding: "10px 0",
                    width: "120px",
                    backgroundColor: "white",
                    color: "#111",
                    border: "1px solid #d1d5db",
                    borderRadius: "4px",
                    fontSize: "14px",
                    fontWeight: "500"
                  }}
                  onClick={() => navigate('/live-class')}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Live_Class_Schedule;