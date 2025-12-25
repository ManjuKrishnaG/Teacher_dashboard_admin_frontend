import React, { useState, useEffect } from "react";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import Navbar from "../../layouts/navbar.jsx";
import "../../assets/styles/dashboard.css";
import { Form, Button, Row, Col, Badge, Card, Alert } from "react-bootstrap";
import { IoIosClose } from "react-icons/io";
import { FaSquareMinus } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import {
  userManagementCreate,
  getBoardList,
  getGradeList,
  getStreamList,
  getGroupList,
  getSubjectList
} from "../../redux/slice/userManagementSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Add_Teacher() {
  const [isToggled, setIsToggled] = useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const {
    boardList,
    gradeList,
    streamList,
    groupList,
    subjectList,
    loading: reduxLoading,
    error: reduxError,
    totalPages,
    totalTeachers
  } = useSelector((state) => state.userManagement);

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Form state
  const [formData, setFormData] = useState({
    teacher_name: "",
    teacher_email: "",
    teacher_mobile: "",
    gender: "",
    dateOfBirth: "",
    dateOfJoining: "",
    department: "",
    designation: "",
    address: "",
    role: "",
    medium: "",
    boardId: "",
    streamId: "",
    groupId: "",
    grades: [],
    subjects: []
  });

  // Dropdown options state
  const [roles, setRoles] = useState([
    {
      _id: "676ea0c49e2a3eab192ea82f",
      role_name: "Teacher",
      status: 1
    }
  ]);

  const [mediums, setMediums] = useState([
    "English Medium"
  ]);

  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Current selection for adding subjects
  const [currentGrade, setCurrentGrade] = useState("");
  const [subjectSelections, setSubjectSelections] = useState({});
  const [subjectHandled, setSubjectHandled] = useState([]);
  const [filteredSubjects, setFilteredSubjects] = useState([]);
  const [fetchingSubjects, setFetchingSubjects] = useState(false);

  // Validation functions
  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "teacher_name":
        if (!value.trim()) {
          error = "Name is required";
        } else if (!/^[A-Za-z\s]{2,}$/.test(value.trim())) {
          error = "Name should contain only letters and spaces, minimum 2 characters";
        }
        break;

      case "teacher_email":
        if (!value.trim()) {
          error = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          error = "Please enter a valid email address";
        }
        break;

      case "teacher_mobile":
        if (!value.trim()) {
          error = "Phone number is required";
        } else if (!/^[6-9]\d{9}$/.test(value)) {
          error = "Phone number must be 10 digits starting with 6, 7, 8, or 9";
        }
        break;

      case "gender":
        if (!value) {
          error = "Gender is required";
        }
        break;

      case "dateOfBirth":
        if (!value) {
          error = "Date of Birth is required";
        } else if (new Date(value) >= new Date()) {
          error = "Date of Birth must be in the past";
        }
        break;

      case "dateOfJoining":
        if (!value) {
          error = "Date of Joining is required";
        } else if (new Date(value) > new Date()) {
          error = "Date of Joining cannot be in the future";
        }
        break;

      case "department":
        if (!value.trim()) {
          error = "Department is required";
        }
        break;

      case "designation":
        if (!value.trim()) {
          error = "Designation is required";
        }
        break;

      case "address":
        if (!value.trim()) {
          error = "Address is required";
        } else if (value.trim().length < 10) {
          error = "Address must be at least 10 characters long";
        }
        break;

      case "role":
        if (!value) {
          error = "Role is required";
        }
        break;

      case "medium":
        if (!value) {
          error = "Medium is required";
        }
        break;

      case "boardId":
        if (!value) {
          error = "Board is required";
        }
        break;

      default:
        break;
    }

    return error;
  };

  // Validate entire form
  const validateForm = () => {
    const newErrors = {};

    // Validate all fields
    Object.keys(formData).forEach(field => {
      if (field !== "streamId" && field !== "groupId" && field !== "grades" && field !== "subjects") {
        const error = validateField(field, formData[field]);
        if (error) {
          newErrors[field] = error;
        }
      }
    });

    // Validate board selection
    if (!formData.boardId) {
      newErrors.boardId = "Board is required";
    }

    // Validate at least one grade and subject is selected
    if (formData.grades.length === 0 || formData.subjects.length === 0) {
      newErrors.subjects = "Please add at least one grade with subjects";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Fetch initial data on component mount
  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      await Promise.all([
        dispatch(getBoardList()),
        dispatch(getGradeList())
      ]);
    } catch (error) {
      console.error("Error fetching initial data:", error);
      toast.error("Failed to load initial data");
    }
  };

  // Check if current grade is 11th or 12th
  const isHigherSecondary = (gradeId) => {
    if (!gradeList || gradeList.length === 0) return false;
    const grade = gradeList.find(g => g._id === gradeId);
    if (!grade) return false;
    return grade.grade_name.includes("11th") || grade.grade_name.includes("12th");
  };

  // Fetch streams when board and grade are selected (for 11th and 12th grades)
  useEffect(() => {
    if (formData.boardId && currentGrade && isHigherSecondary(currentGrade)) {
      fetchStreams();
    } else {
      setFormData(prev => ({
        ...prev,
        streamId: "",
        groupId: ""
      }));
    }
  }, [formData.boardId, currentGrade]);

  // Fetch groups when stream is selected (for 11th and 12th grades)
  useEffect(() => {
    if (formData.streamId && isHigherSecondary(currentGrade)) {
      fetchGroups();
    } else if (!isHigherSecondary(currentGrade)) {
      setFormData(prev => ({
        ...prev,
        groupId: ""
      }));
    }
  }, [formData.streamId, currentGrade]);

  // Fetch subjects when all required parameters are available
  useEffect(() => {
    if (formData.boardId && currentGrade) {
      if (!isHigherSecondary(currentGrade)) {
        fetchSubjects();
      } else if (formData.streamId && formData.groupId) {
        fetchSubjects();
      } else {
        setFilteredSubjects([]);
      }
    } else {
      setFilteredSubjects([]);
    }
  }, [formData.boardId, currentGrade, formData.streamId, formData.groupId]);

  // Update filtered subjects when subjectList changes
  useEffect(() => {
    if (subjectList && subjectList.length > 0) {
      setFilteredSubjects(subjectList);

      // Restore checkbox selections for current grade when subjects are loaded
      if (currentGrade && subjectSelections[currentGrade]) {
        // Selections will be automatically restored through the checked property
      }
    } else {
      setFilteredSubjects([]);
    }
  }, [subjectList, currentGrade, subjectSelections]);

  const fetchStreams = async () => {
    if (!formData.boardId || !currentGrade) return;
    try {
      const data = { boardId: formData.boardId, gradeId: currentGrade };
      await dispatch(getStreamList(data)).unwrap();
    } catch (error) {
      console.error("Error fetching streams:", error);
      toast.error("Failed to load streams");
    }
  };

  const fetchGroups = async () => {
    if (!formData.streamId) return;
    try {
      const data = { stream_id: formData.streamId };
      await dispatch(getGroupList(data)).unwrap();
    } catch (error) {
      console.error("Error fetching groups:", error);
      toast.error("Failed to load groups");
    }
  };

  const fetchSubjects = async () => {
    if (!formData.boardId || !currentGrade) return;

    if (isHigherSecondary(currentGrade) && (!formData.streamId || !formData.groupId)) {
      setFilteredSubjects([]);
      return;
    }

    setFetchingSubjects(true);
    try {
      const data = {
        boardId: formData.boardId,
        gradeId: currentGrade,
        streamId: formData.streamId || "",
        groupId: formData.groupId || ""
      };
      await dispatch(getSubjectList(data)).unwrap();
    } catch (error) {
      console.error("Error fetching subjects:", error);
      toast.error("Failed to load subjects");
      setFilteredSubjects([]);
    } finally {
      setFetchingSubjects(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }

    // Additional logic for boardId
    if (name === "boardId") {
      setCurrentGrade("");
      setSubjectSelections({});
      setFilteredSubjects([]);
      setSubjectHandled([]);
      setFormData(prev => ({
        ...prev,
        grades: [],
        subjects: [],
        streamId: "",
        groupId: ""
      }));
    }
  };

  const handleGradeChange = (e) => {
    const gradeId = e.target.value;
    setCurrentGrade(gradeId);

    // Reset stream and group when grade changes
    setFormData(prev => ({
      ...prev,
      streamId: "",
      groupId: ""
    }));
  };

  // Real-time validation on blur
  const handleBlur = (e) => {
    const { name, value } = e.target;
    
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));

    const error = validateField(name, value);
    
    setErrors(prev => ({
      ...prev,
      [name]: error
    }));
  };

  // Improved checkbox handler - maintains state per grade
  const handleCheckboxChange = (subjectId) => {
    if (!currentGrade) return;

    setSubjectSelections(prev => {
      const currentGradeSelections = prev[currentGrade] || [];
      const newSelections = currentGradeSelections.includes(subjectId)
        ? currentGradeSelections.filter(id => id !== subjectId)
        : [...currentGradeSelections, subjectId];

      return {
        ...prev,
        [currentGrade]: newSelections
      };
    });
  };

  // Get current selections for the currently selected grade
  const getCurrentSelections = () => {
    return subjectSelections[currentGrade] || [];
  };

  const handleAddSubjects = () => {
    const currentSelections = getCurrentSelections();

    if (!currentGrade || currentSelections.length === 0 || !formData.boardId) {
      toast.warning("Please select a board, grade and at least one subject");
      return;
    }

    if (isHigherSecondary(currentGrade) && (!formData.streamId || !formData.groupId)) {
      toast.warning("For 11th and 12th grades, please select both stream and group");
      return;
    }

    const gradeObj = gradeList.find(g => g._id === currentGrade);
    const boardObj = boardList.find(b => b._id === formData.boardId);
    const streamObj = streamList.find(s => s._id === formData.streamId);
    const groupObj = groupList.find(g => g._id === formData.groupId);

    const selectedSubjects = filteredSubjects
      .filter(s => currentSelections.includes(s._id))
      .map(sub => ({
        id: sub._id,
        name: sub.title
      }));

    // Check if this grade already exists in subjectHandled
    const existingGradeIndex = subjectHandled.findIndex(entry =>
      entry.gradeId === currentGrade && entry.boardId === formData.boardId
    );

    if (existingGradeIndex !== -1) {
      // Update existing entry
      const updatedSubjectHandled = [...subjectHandled];
      const existingEntry = updatedSubjectHandled[existingGradeIndex];

      // Get new subject IDs that don't exist in current entry
      const newSubjectIds = selectedSubjects
        .filter(newSub => !existingEntry.subjects.some(existingSub => existingSub.id === newSub.id))
        .map(sub => sub.id);

      if (newSubjectIds.length === 0) {
        toast.info("All selected subjects are already added for this grade");
        return;
      }

      updatedSubjectHandled[existingGradeIndex].subjects = [
        ...existingEntry.subjects,
        ...selectedSubjects.filter(sub => newSubjectIds.includes(sub.id))
      ];

      setSubjectHandled(updatedSubjectHandled);

      // Update form data - add only new subject IDs
      setFormData(prev => ({
        ...prev,
        subjects: [...prev.subjects, ...newSubjectIds]
      }));

    } else {
      // Create new entry
      const newEntry = {
        id: Date.now().toString(),
        gradeId: currentGrade,
        boardId: formData.boardId,
        streamId: formData.streamId,
        groupId: formData.groupId,
        grade: gradeObj?.grade_name || "Unknown Grade",
        board: boardObj?.board_name || "Unknown Board",
        stream: streamObj?.stream_name || "",
        group: groupObj?.group_name || "",
        isHigherSecondary: isHigherSecondary(currentGrade),
        subjects: selectedSubjects
      };

      setSubjectHandled(prev => [...prev, newEntry]);

      // Update form data
      const newSubjectIds = selectedSubjects.map(sub => sub.id);
      setFormData(prev => ({
        ...prev,
        grades: [...prev.grades, currentGrade],
        subjects: [...prev.subjects, ...newSubjectIds]
      }));
    }

    // Clear subjects validation error when subjects are added
    if (errors.subjects) {
      setErrors(prev => ({
        ...prev,
        subjects: ""
      }));
    }

    toast.success("Subjects added successfully!");
  };

  const removeSubject = (entryId, subjectId) => {
    setSubjectHandled(prev =>
      prev.map(entry => {
        if (entry.id === entryId) {
          const updatedSubjects = entry.subjects.filter(sub => sub.id !== subjectId);
          if (updatedSubjects.length === 0) return null;
          return { ...entry, subjects: updatedSubjects };
        }
        return entry;
      }).filter(entry => entry !== null)
    );

    // Also remove from subjectSelections if this grade is currently selected
    setSubjectSelections(prev => {
      const entry = subjectHandled.find(e => e.id === entryId);
      if (entry && prev[entry.gradeId]) {
        return {
          ...prev,
          [entry.gradeId]: prev[entry.gradeId].filter(id => id !== subjectId)
        };
      }
      return prev;
    });

    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.filter(id => id !== subjectId)
    }));
  };

  const removeEntry = (entryId) => {
    const entryToRemove = subjectHandled.find(entry => entry.id === entryId);
    if (entryToRemove) {
      const subjectIdsToRemove = entryToRemove.subjects.map(sub => sub.id);

      // Remove from subjectSelections
      setSubjectSelections(prev => {
        const newSelections = { ...prev };
        if (newSelections[entryToRemove.gradeId]) {
          newSelections[entryToRemove.gradeId] = newSelections[entryToRemove.gradeId]
            .filter(id => !subjectIdsToRemove.includes(id));
        }
        return newSelections;
      });

      setFormData(prev => ({
        ...prev,
        grades: prev.grades.filter(gradeId => gradeId !== entryToRemove.gradeId),
        subjects: prev.subjects.filter(subjectId => !subjectIdsToRemove.includes(subjectId))
      }));
    }

    setSubjectHandled(prev => prev.filter(entry => entry.id !== entryId));
    toast.info("Grade and associated subjects removed");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    // Mark all fields as touched to show all errors
    const allTouched = {};
    Object.keys(formData).forEach(key => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    // Validate form before submission
    if (!validateForm()) {
      setLoading(false);
      toast.error("Please fix the validation errors before submitting");
      return;
    }

    try {
      const submitData = {
        teacher_name: formData.teacher_name.trim(),
        teacher_email: formData.teacher_email.trim(),
        teacher_mobile: formData.teacher_mobile.trim(),
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth,
        dateOfJoining: formData.dateOfJoining,
        department: formData.department.trim(),
        designation: formData.designation.trim(),
        address: formData.address.trim(),
        role: formData.role,
        medium: formData.medium,
        boardId: formData.boardId,
        streamId: formData.streamId,
        groupId: formData.groupId,
        grades: formData.grades,
        subjects: formData.subjects
      };

      const result = await dispatch(userManagementCreate(submitData));

      if (userManagementCreate.fulfilled.match(result)) {
        toast.success("Teacher registered successfully!");
        setSuccess("Teacher registered successfully!");

        // Reset form ONLY after successful submission
        setFormData({
          teacher_name: "",
          teacher_email: "",
          teacher_mobile: "",
          gender: "",
          dateOfBirth: "",
          dateOfJoining: "",
          department: "",
          designation: "",
          address: "",
          role: "",
          medium: "",
          boardId: "",
          streamId: "",
          groupId: "",
          grades: [],
          subjects: []
        });
        setSubjectHandled([]);
        setCurrentGrade("");
        setSubjectSelections({});
        setFilteredSubjects([]);
        setErrors({});
        setTouched({});

        setTimeout(() => {
          navigate("/academic-coordinator/user-management");
        }, 1500);

      } else {
        const errorMsg = result.payload?.message || "Failed to register teacher";
        setError(errorMsg);
        toast.error(errorMsg);
      }
    } catch (error) {
      console.error("Submission error:", error);
      setError("Something went wrong. Please try again.");
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const canShowSubjects = () => {
    if (!formData.boardId || !currentGrade) return false;
    if (isHigherSecondary(currentGrade)) return formData.streamId && formData.groupId;
    return true;
  };

  const getSubjectLoadingMessage = () => {
    if (!formData.boardId) return "Select a board to see subjects";
    if (!currentGrade) return "Select a grade to see subjects";
    if (isHigherSecondary(currentGrade)) {
      if (!formData.streamId) return "Select a stream to see subjects";
      if (!formData.groupId) return "Select a group to see subjects";
    }
    return "Loading subjects...";
  };

  // Helper function to check if field should show error
  const shouldShowError = (fieldName) => {
    return touched[fieldName] && errors[fieldName];
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid py-4 mt-3">
            <h5 className="fw-bold mb-4">Add Teacher</h5>

            {error && <Alert variant="danger" onClose={() => setError("")} dismissible>{error}</Alert>}
            {success && <Alert variant="success" onClose={() => setSuccess("")} dismissible>{success}</Alert>}

            <Row className="g-5">
              {/* Left Side - Form */}
              <Col xl={6} lg={6} md={12} xs={12}>
                <Form onSubmit={handleSubmit}>

                  {/* Name */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Name</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Control
                        type="text"
                        name="teacher_name"
                        value={formData.teacher_name}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Enter Name"
                        isInvalid={shouldShowError('teacher_name')}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.teacher_name}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Email */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>E-mail ID</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Control
                        type="email"
                        name="teacher_email"
                        value={formData.teacher_email}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Enter E-mail ID"
                        isInvalid={shouldShowError('teacher_email')}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.teacher_email}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Phone Number */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Phone Number</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Control
                        type="text"
                        name="teacher_mobile"
                        value={formData.teacher_mobile}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Enter Phone Number"
                        isInvalid={shouldShowError('teacher_mobile')}
                        maxLength="10"
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.teacher_mobile}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Gender */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Gender</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        isInvalid={shouldShowError('gender')}
                      >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        {errors.gender}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Date of Birth */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Date of Birth</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Control
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        isInvalid={shouldShowError('dateOfBirth')}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.dateOfBirth}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Date of Joining */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Date of Joining</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Control
                        type="date"
                        name="dateOfJoining"
                        value={formData.dateOfJoining}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        isInvalid={shouldShowError('dateOfJoining')}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.dateOfJoining}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Department */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Department</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Control
                        type="text"
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Enter Department"
                        isInvalid={shouldShowError('department')}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.department}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Designation */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Designation</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Control
                        type="text"
                        name="designation"
                        value={formData.designation}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Enter Designation"
                        isInvalid={shouldShowError('designation')}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.designation}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Address */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Address</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        placeholder="Enter Address"
                        isInvalid={shouldShowError('address')}
                      />
                      <Form.Control.Feedback type="invalid">
                        {errors.address}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Role */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Role</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Select
                        name="role"
                        value={formData.role}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        isInvalid={shouldShowError('role')}
                      >
                        <option value="">Select Role</option>
                        {roles.map(role => (
                          <option key={role._id} value={role._id}>
                            {role.role_name}
                          </option>
                        ))}
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        {errors.role}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Medium */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Medium</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Select
                        name="medium"
                        value={formData.medium}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        isInvalid={shouldShowError('medium')}
                      >
                        <option value="">Select Medium</option>
                        {mediums.map((medium, index) => (
                          <option key={index} value={medium}>{medium}</option>
                        ))}
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        {errors.medium}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Board */}
                  <Form.Group as={Row} className="mb-3">
                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Board</Form.Label>
                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                    <Col sm={7}>
                      <Form.Select
                        name="boardId"
                        value={formData.boardId}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        isInvalid={shouldShowError('boardId')}
                      >
                        <option value="">Select Board</option>
                        {boardList.map(board => (
                          <option key={board._id} value={board._id}>{board.board_name}</option>
                        ))}
                      </Form.Select>
                      <Form.Control.Feedback type="invalid">
                        {errors.boardId}
                      </Form.Control.Feedback>
                    </Col>
                  </Form.Group>

                  {/* Grades and Subjects Section */}
                  <Row className="mb-3 py-3 px-2 rounded-3" style={{ backgroundColor: "#F2F3FF" }}>
                    <Col md={12}>
                      <div className="row mb-2">
                        <div className="col-4">
                          <Form.Label style={{ fontSize: "14px" }}>Grade</Form.Label>
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-6">
                          <Form.Select
                            value={currentGrade}
                            onChange={handleGradeChange}
                            disabled={!formData.boardId || reduxLoading}
                          >
                            <option value="">Select Grade</option>
                            {gradeList.map(grade => (
                              <option key={grade._id} value={grade._id}>{grade.grade_name}</option>
                            ))}
                          </Form.Select>
                          {!formData.boardId && (
                            <small className="text-muted">Please select a board first</small>
                          )}
                        </div>
                      </div>
                    </Col>

                    {/* Stream - Only visible for 11th and 12th grades */}
                    {isHigherSecondary(currentGrade) && (
                      <Form.Group as={Row} className="mb-3">
                        <Form.Label column sm={4} style={{ fontSize: "14px" }}>Stream</Form.Label>
                        <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                        <Col sm={7}>
                          <Form.Select
                            name="streamId"
                            value={formData.streamId}
                            onChange={handleInputChange}
                            required={isHigherSecondary(currentGrade)}
                            disabled={reduxLoading}
                          >
                            <option value="">Select Stream</option>
                            {streamList.map(stream => (
                              <option key={stream._id} value={stream._id}>{stream.stream_name}</option>
                            ))}
                          </Form.Select>
                        </Col>
                      </Form.Group>
                    )}

                    {/* Group - Only visible for 11th and 12th grades */}
                    {isHigherSecondary(currentGrade) && (
                      <Form.Group as={Row} className="mb-3">
                        <Form.Label column sm={4} style={{ fontSize: "14px" }}>Group</Form.Label>
                        <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                        <Col sm={7}>
                          <Form.Select
                            name="groupId"
                            value={formData.groupId}
                            onChange={handleInputChange}
                            required={isHigherSecondary(currentGrade)}
                            disabled={reduxLoading || !formData.streamId}
                          >
                            <option value="">Select Group</option>
                            {groupList.map(group => (
                              <option key={group._id} value={group._id}>{group.group_name}</option>
                            ))}
                          </Form.Select>
                        </Col>
                      </Form.Group>
                    )}

                    <Col md={12}>
                      <div className="row mb-2">
                        <div className="col-4">
                          <Form.Label style={{ fontSize: "14px" }}>Subjects</Form.Label>
                        </div>
                        <div className="col-1">:</div>
                        <div className="col-7">
                          {!canShowSubjects() ? (
                            <div className="text-muted">
                              {getSubjectLoadingMessage()}
                            </div>
                          ) : fetchingSubjects || reduxLoading ? (
                            <div className="text-muted">Loading subjects...</div>
                          ) : filteredSubjects.length === 0 ? (
                            <div className="text-muted">No subjects available for this selection</div>
                          ) : (
                            <div>
                              {filteredSubjects.map(subject => (
                                <div key={subject._id} className="d-inline-flex align-items-center me-3">
                                  <label className="d-flex align-items-center" style={{ cursor: "pointer" }}>
                                    <Form.Check
                                      key={subject._id}
                                      type="checkbox"
                                      checked={getCurrentSelections().includes(subject._id)}
                                      onChange={() => handleCheckboxChange(subject._id)}
                                    />
                                    {subject.title}
                                  </label>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </Col>

                    {/* Subjects validation error */}
                    {errors.subjects && (
                      <Col md={12}>
                        <div className="alert alert-danger py-2 mb-3">
                          <small>{errors.subjects}</small>
                        </div>
                      </Col>
                    )}

                    {/* Added subjects info */}
                    {getCurrentSelections().length > 0 && (
                      <Col md={12}>
                        <div className="alert alert-info py-2 mb-3">
                          <small>
                            <strong>{getCurrentSelections().length} subject(s) selected</strong> -
                            Click "Add" to include them for this grade
                          </small>
                        </div>
                      </Col>
                    )}

                    <div className="d-flex justify-content-end gap-2">
                      {/* Clear selection button */}
                      {getCurrentSelections().length > 0 && (
                        <Button
                          type="button"
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => {
                            setSubjectSelections(prev => ({
                              ...prev,
                              [currentGrade]: []
                            }));
                          }}
                        >
                          Clear Selection
                        </Button>
                      )}

                      <Button
                        type="button"
                        className="btn btn-custom"
                        onClick={handleAddSubjects}
                        disabled={!canShowSubjects() || getCurrentSelections().length === 0 || fetchingSubjects}
                      >
                        Add Subjects
                      </Button>
                    </div>
                  </Row>

                  {/* Submit Buttons */}
                  <div className="mt-4 d-flex flex-wrap justify-content-start gap-3">
                    <Button
                      type="submit"
                      disabled={loading || reduxLoading}
                      style={{
                        padding: "10px 0",
                        width: "120px",
                        backgroundColor: "#06103B",
                        color: "white",
                        border: "none",
                        borderRadius: "4px",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                    >
                      {loading ? "Submitting..." : "Submit"}
                    </Button>
                    <Button
                      type="button"
                      style={{
                        padding: "10px 0",
                        width: "120px",
                        backgroundColor: "white",
                        color: "#111",
                        border: "1px solid #d1d5db",
                        borderRadius: "4px",
                        fontSize: "14px",
                        fontWeight: "500",
                      }}
                      onClick={() => navigate("/academic-coordinator/user-management")}
                    >
                      Cancel
                    </Button>
                  </div>
                </Form>
              </Col>

              {/* Right Side - Preview */}
              <Col xl={6} lg={6} md={12} xs={12}>
                <h5 className="fw-semibold">Preview</h5>
                <Card className="py-3 px-5 border-0" style={{ backgroundColor: "#F2F3FF" }}>
                  <div>
                    {subjectHandled.length === 0 ? (
                      <p className="text-muted text-center py-4">No subjects added yet</p>
                    ) : (
                      subjectHandled.map((entry) => (
                        <div key={entry.id} className="mb-4">
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <h6 className="fw-bold mb-0" style={{ color: "#170645" }}>
                              {entry.grade} - {entry.board}
                            </h6>
                            <span
                              style={{ color: "#dc3545", cursor: "pointer", fontSize: "18px" }}
                              onClick={() => removeEntry(entry.id)}
                              title="Remove all subjects for this grade"
                            >
                              <FaSquareMinus />
                            </span>
                          </div>

                          {entry.isHigherSecondary && (
                            <>
                              <Row className="mb-2 align-items-center">
                                <Col md={3}>
                                  <p className="fw-semibold mb-0" style={{ fontSize: "14px" }}>Stream :</p>
                                </Col>
                                <Col md={9} className="mb-0" style={{ fontSize: "14px" }}>
                                  {entry.stream || <span className="text-muted">Not selected</span>}
                                </Col>
                              </Row>

                              <Row className="mb-2 align-items-center">
                                <Col md={3}>
                                  <p className="fw-semibold mb-0" style={{ fontSize: "14px" }}>Group :</p>
                                </Col>
                                <Col md={9} className="mb-0" style={{ fontSize: "14px" }}>
                                  {entry.group || <span className="text-muted">Not selected</span>}
                                </Col>
                              </Row>
                            </>
                          )}

                          <Row className="mb-2 align-items-start">
                            <Col md={3}>
                              <p className="fw-semibold mb-2" style={{ fontSize: "14px" }}>Subjects :</p>
                            </Col>
                            <Col md={9}>
                              <div className="d-flex flex-wrap gap-2">
                                {entry.subjects.length === 0 ? (
                                  <span className="text-muted">No subjects added</span>
                                ) : (
                                  entry.subjects.map((sub) => (
                                    <div key={sub.id} className="position-relative">
                                      <Badge
                                        bg="light"
                                        text="dark"
                                        className="d-flex align-items-center gap-1 px-3 py-2"
                                        style={{
                                          borderRadius: "6px",
                                          border: "1px solid #dee2e6",
                                          fontSize: "13px",
                                          fontWeight: "500"
                                        }}
                                      >
                                        {sub.name}
                                        <Button
                                          size="sm"
                                          onClick={() => removeSubject(entry.id, sub.id)}
                                          className="p-0 lh-1"
                                          style={{
                                            backgroundColor: "transparent",
                                            color: "#dc3545",
                                            border: "none",
                                            width: "16px",
                                            height: "16px",
                                            fontSize: "14px",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                          }}
                                          title="Remove subject"
                                        >
                                          <IoIosClose />
                                        </Button>
                                      </Badge>
                                    </div>
                                  ))
                                )}
                              </div>
                            </Col>
                          </Row>

                          {subjectHandled.length > 1 && (
                            <hr className="mt-3 border-2" style={{ borderColor: "#D5D5D5" }} />
                          )}
                        </div>
                      ))
                    )}

                    {/* Summary Information */}
                    {subjectHandled.length > 0 && (
                      <div className="mt-3 p-3 rounded" style={{ backgroundColor: "#e9ecef", border: "1px solid #ced4da" }}>
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fw-semibold" style={{ fontSize: "14px" }}>
                            Total Grades: <Badge bg="primary">{subjectHandled.length}</Badge>
                          </span>
                          <span className="fw-semibold" style={{ fontSize: "14px" }}>
                            Total Subjects: <Badge bg="success">{formData.subjects.length}</Badge>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </Col>
            </Row>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Add_Teacher;