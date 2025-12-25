import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Form, Row, Col, Badge, Card, Alert, Button } from "react-bootstrap";
import { IoIosClose } from "react-icons/io";
import { FaSquareMinus } from "react-icons/fa6";
import { toast } from "react-toastify";
import Navbar from "../../layouts/navbar";
import Sidebar from "../../layouts/sidebar";
import {
    getOneUserManagement,
    updateUserManagement,
    getBoardList,
    getGradeList,
    getStreamList,
    getGroupList,
    getSubjectList
} from "../../redux/slice/userManagementSlice";

const EditTeacher = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [isToggled, setIsToggled] = useState(false);
    const [loading, setLoading] = useState(false);
    const [editLoading, setEditLoading] = useState(false);
    const [error, setError] = useState("");
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    // States from original edit modal
    const [editSubjectHandled, setEditSubjectHandled] = useState([]);
    const [editCurrentGrade, setEditCurrentGrade] = useState("");
    const [editSubjectSelections, setEditSubjectSelections] = useState({});
    const [editTeacherDetail, setEditTeacherDetail] = useState(null);
    const [fetchingSubjects, setFetchingSubjects] = useState(false);

    const {
        boardList,
        gradeList,
        streamList,
        groupList,
        subjectList
    } = useSelector((state) => state.userManagement);

    // Complete form state including grades and subjects
    const [editFormData, setEditFormData] = useState({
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
        status: 1,
        grades: [],
        subjects: []
    });

    const toggleSidebar = () => setIsToggled((prev) => !prev);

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
        Object.keys(editFormData).forEach(field => {
            if (field !== "streamId" && field !== "groupId" && field !== "grades" && field !== "subjects" && field !== "status") {
                const error = validateField(field, editFormData[field]);
                if (error) {
                    newErrors[field] = error;
                }
            }
        });

        // Validate board selection
        if (!editFormData.boardId) {
            newErrors.boardId = "Board is required";
        }

        // Validate at least one grade and subject is selected
        if (editSubjectHandled.length === 0) {
            newErrors.subjects = "Please add at least one grade with subjects";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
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

    // Helper function to check if field should show error
    const shouldShowError = (fieldName) => {
        return touched[fieldName] && errors[fieldName];
    };

    // Fetch teacher data on component mount
    useEffect(() => {
        if (id) {
            fetchTeacherData();
        }
    }, [id]);

    // Fetch initial data
    useEffect(() => {
        dispatch(getBoardList());
        dispatch(getGradeList());
    }, [dispatch]);

    const fetchTeacherData = async () => {
        setLoading(true);
        try {
            const payload = id;
            const result = await dispatch(getOneUserManagement(payload)).unwrap();

            const teacher = result?.data;
            if (teacher) {
                setEditTeacherDetail(teacher);
                initializeFormData(teacher);
            } else {
                toast.error("Teacher not found");
                navigate("/academic-coordinator/user-management");
            }
        } catch (error) {
            toast.error("Failed to load teacher data");
            console.error("Error fetching teacher:", error);
        } finally {
            setLoading(false);
        }
    };

    const initializeFormData = (teacher) => {
        // Extract all grade IDs and subject IDs from subjectHandled
        const allGrades = teacher.subjectHandled?.map(entry => entry.grade?._id || entry.gradeId) || [];
        const allSubjects = teacher.subjectHandled?.flatMap(entry => 
            entry.subject?.map(sub => sub._id) || []
        ) || [];

        setEditFormData({
            teacher_name: teacher.teacher_name || "",
            teacher_email: teacher.teacher_email || "",
            teacher_mobile: teacher.teacher_mobile || "",
            gender: teacher.gender || "",
            dateOfBirth: teacher.dateOfBirth ? teacher.dateOfBirth.split('T')[0] : "",
            dateOfJoining: teacher.dateOfJoining ? teacher.dateOfJoining.split('T')[0] : "",
            department: teacher.department || "",
            designation: teacher.designation || "",
            address: teacher.address || "",
            role: teacher.role?._id || teacher.role || "",
            medium: teacher.medium || "",
            boardId: teacher.board?._id || teacher.boardId || "",
            streamId: teacher.subjectHandled?.[0]?.stream?._id || teacher.subjectHandled?.[0]?.streamId || "",
            groupId: teacher.subjectHandled?.[0]?.group?._id || teacher.subjectHandled?.[0]?.groupId || "",
            status: teacher.status || 1,
            grades: allGrades,
            subjects: allSubjects
        });

        // Format existing subject handled data
        if (teacher.subjectHandled && teacher.subjectHandled.length > 0) {
            const formattedSubjects = teacher.subjectHandled.map((handled, index) => ({
                id: handled._id || `edit-${index}-${Date.now()}`,
                gradeId: handled.grade?._id || handled.gradeId,
                boardId: teacher.board?._id || teacher.boardId,
                streamId: handled.stream?._id || handled.streamId,
                groupId: handled.group?._id || handled.groupId,
                grade: handled.grade?.grade_name || "Unknown Grade",
                board: teacher.board?.board_name || "Unknown Board",
                stream: handled.stream?.stream_name || "",
                group: handled.group?.group_name || "",
                isHigherSecondary: isHigherSecondary(handled.grade?._id || handled.gradeId),
                subjects: handled.subject?.map(sub => ({
                    id: sub._id,
                    name: sub.title
                })) || []
            }));
            setEditSubjectHandled(formattedSubjects);

            // Initialize subject selections - FIXED: Only include subjects that are actually in the current selections
            const initialSelections = {};
            formattedSubjects.forEach(entry => {
                initialSelections[entry.gradeId] = entry.subjects.map(sub => sub.id);
            });
            setEditSubjectSelections(initialSelections);
        }
    };

    // Check if current grade is 11th or 12th
    const isHigherSecondary = (gradeId) => {
        if (!gradeList || gradeList.length === 0) return false;
        const grade = gradeList.find(g => g._id === gradeId);
        if (!grade) return false;
        return grade.grade_name.includes("11th") || grade.grade_name.includes("12th");
    };

    // Fetch streams when board and grade are selected
    useEffect(() => {
        if (editFormData.boardId && editCurrentGrade && isHigherSecondary(editCurrentGrade)) {
            fetchEditStreams();
        }
    }, [editFormData.boardId, editCurrentGrade]);

    // Fetch groups when stream is selected
    useEffect(() => {
        if (editFormData.streamId && isHigherSecondary(editCurrentGrade)) {
            fetchEditGroups();
        }
    }, [editFormData.streamId, editCurrentGrade]);

    // Fetch subjects when all required parameters are available
    useEffect(() => {
        if (editFormData.boardId && editCurrentGrade) {
            if (!isHigherSecondary(editCurrentGrade)) {
                fetchEditSubjects();
            } else if (editFormData.streamId && editFormData.groupId) {
                fetchEditSubjects();
            }
        }
    }, [editFormData.boardId, editCurrentGrade, editFormData.streamId, editFormData.groupId]);

    const fetchEditStreams = async () => {
        if (!editFormData.boardId || !editCurrentGrade) return;
        try {
            const data = { boardId: editFormData.boardId, gradeId: editCurrentGrade };
            await dispatch(getStreamList(data)).unwrap();
        } catch (error) {
            console.error("Error fetching streams:", error);
            toast.error("Failed to load streams");
        }
    };

    const fetchEditGroups = async () => {
        if (!editFormData.streamId) return;
        try {
            const data = { stream_id: editFormData.streamId };
            await dispatch(getGroupList(data)).unwrap();
        } catch (error) {
            console.error("Error fetching groups:", error);
            toast.error("Failed to load groups");
        }
    };

    const fetchEditSubjects = async () => {
        if (!editFormData.boardId || !editCurrentGrade) return;

        if (isHigherSecondary(editCurrentGrade) && (!editFormData.streamId || !editFormData.groupId)) {
            return;
        }

        setFetchingSubjects(true);
        try {
            const data = {
                boardId: editFormData.boardId,
                gradeId: editCurrentGrade,
                streamId: editFormData.streamId || "",
                groupId: editFormData.groupId || ""
            };
            await dispatch(getSubjectList(data)).unwrap();
        } catch (error) {
            console.error("Error fetching subjects:", error);
            toast.error("Failed to load subjects");
        } finally {
            setFetchingSubjects(false);
        }
    };

    const handleEditInputChange = (e) => {
        const { name, value } = e.target;
        
        setEditFormData(prev => ({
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

        if (name === "boardId") {
            setEditCurrentGrade("");
            setEditSubjectSelections({});
            setEditFormData(prev => ({
                ...prev,
                streamId: "",
                groupId: ""
            }));
        }
    };

    const handleEditGradeChange = (e) => {
        setEditCurrentGrade(e.target.value);
    };

    const handleEditCheckboxChange = (subjectId) => {
        if (!editCurrentGrade) return;

        setEditSubjectSelections(prev => {
            const currentGradeSelections = prev[editCurrentGrade] || [];
            const newSelections = currentGradeSelections.includes(subjectId)
                ? currentGradeSelections.filter(id => id !== subjectId)
                : [...currentGradeSelections, subjectId];

            return {
                ...prev,
                [editCurrentGrade]: newSelections
            };
        });
    };

    // FIXED: Get current selections that are NOT already in the subjectHandled for this grade
    const getEditCurrentSelections = () => {
        if (!editCurrentGrade) return [];
        
        const currentSelections = editSubjectSelections[editCurrentGrade] || [];
        
        // Filter out subjects that are already in the subjectHandled for this grade
        const existingEntry = editSubjectHandled.find(entry => 
            entry.gradeId === editCurrentGrade && entry.boardId === editFormData.boardId
        );
        
        if (existingEntry) {
            const existingSubjectIds = existingEntry.subjects.map(sub => sub.id);
            return currentSelections.filter(subjectId => !existingSubjectIds.includes(subjectId));
        }
        
        return currentSelections;
    };

    // FIXED: Check if a subject should be checked in the checkbox
    const isSubjectChecked = (subjectId) => {
        if (!editCurrentGrade) return false;
        
        const currentSelections = editSubjectSelections[editCurrentGrade] || [];
        return currentSelections.includes(subjectId);
    };

    const handleEditAddSubjects = () => {
        const currentSelections = getEditCurrentSelections();

        if (!editCurrentGrade || currentSelections.length === 0 || !editFormData.boardId) {
            toast.warning("Please select a board, grade and at least one subject");
            return;
        }

        if (isHigherSecondary(editCurrentGrade) && (!editFormData.streamId || !editFormData.groupId)) {
            toast.warning("For 11th and 12th grades, please select both stream and group");
            return;
        }

        const gradeObj = gradeList.find(g => g._id === editCurrentGrade);
        const boardObj = boardList.find(b => b._id === editFormData.boardId);
        const streamObj = streamList.find(s => s._id === editFormData.streamId);
        const groupObj = groupList.find(g => g._id === editFormData.groupId);

        const selectedSubjects = subjectList
            .filter(s => currentSelections.includes(s._id))
            .map(sub => ({
                id: sub._id,
                name: sub.title
            }));

        // Check if this grade already exists
        const existingGradeIndex = editSubjectHandled.findIndex(entry =>
            entry.gradeId === editCurrentGrade && entry.boardId === editFormData.boardId
        );

        if (existingGradeIndex !== -1) {
            // Update existing entry
            const updatedSubjectHandled = [...editSubjectHandled];
            const existingEntry = updatedSubjectHandled[existingGradeIndex];

            // Get new subject IDs that don't exist in current entry
            const newSubjectIds = selectedSubjects
                .filter(newSub => !existingEntry.subjects.some(existingSub => existingSub.id === newSub.id))
                .map(sub => sub.id);

            if (newSubjectIds.length === 0) {
                toast.info("All selected subjects are already added for this grade");
                return;
            }

            // Update the entry with new subjects
            updatedSubjectHandled[existingGradeIndex] = {
                ...existingEntry,
                subjects: [
                    ...existingEntry.subjects,
                    ...selectedSubjects.filter(sub => newSubjectIds.includes(sub.id))
                ]
            };

            setEditSubjectHandled(updatedSubjectHandled);

            // Update form data - add only new subject IDs
            setEditFormData(prev => ({
                ...prev,
                subjects: [...prev.subjects, ...newSubjectIds]
            }));

        } else {
            // Create new entry
            const newEntry = {
                id: Date.now().toString(),
                gradeId: editCurrentGrade,
                boardId: editFormData.boardId,
                streamId: editFormData.streamId,
                groupId: editFormData.groupId,
                grade: gradeObj?.grade_name || "Unknown Grade",
                board: boardObj?.board_name || "Unknown Board",
                stream: streamObj?.stream_name || "",
                group: groupObj?.group_name || "",
                isHigherSecondary: isHigherSecondary(editCurrentGrade),
                subjects: selectedSubjects
            };

            setEditSubjectHandled(prev => [...prev, newEntry]);

            // Update form data
            const newSubjectIds = selectedSubjects.map(sub => sub.id);
            setEditFormData(prev => ({
                ...prev,
                grades: [...prev.grades, editCurrentGrade],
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

        // Clear current selections after adding
        setEditSubjectSelections(prev => ({
            ...prev,
            [editCurrentGrade]: []
        }));

        toast.success("Subjects added successfully!");
    };

    // FIXED: Remove subject function - properly sync with checkbox state
    const removeEditSubject = (entryId, subjectId) => {
        // Remove from subject handled
        setEditSubjectHandled(prev =>
            prev.map(entry => {
                if (entry.id === entryId) {
                    const updatedSubjects = entry.subjects.filter(sub => sub.id !== subjectId);
                    // If no subjects left, return null to remove the entry
                    if (updatedSubjects.length === 0) {
                        return null;
                    }
                    return { ...entry, subjects: updatedSubjects };
                }
                return entry;
            }).filter(entry => entry !== null)
        );

        // Remove from subject selections for that grade
        const entry = editSubjectHandled.find(e => e.id === entryId);
        if (entry) {
            setEditSubjectSelections(prev => ({
                ...prev,
                [entry.gradeId]: (prev[entry.gradeId] || []).filter(id => id !== subjectId)
            }));
        }

        // Remove from form data
        setEditFormData(prev => ({
            ...prev,
            subjects: prev.subjects.filter(id => id !== subjectId)
        }));

        toast.info("Subject removed");
    };

    // FIXED: Remove entire entry function
    const removeEditEntry = (entryId) => {
        const entryToRemove = editSubjectHandled.find(entry => entry.id === entryId);
        if (entryToRemove) {
            const subjectIdsToRemove = entryToRemove.subjects.map(sub => sub.id);

            // Remove from subjectSelections
            setEditSubjectSelections(prev => {
                const newSelections = { ...prev };
                if (newSelections[entryToRemove.gradeId]) {
                    newSelections[entryToRemove.gradeId] = newSelections[entryToRemove.gradeId]
                        .filter(id => !subjectIdsToRemove.includes(id));
                }
                return newSelections;
            });

            // Remove from form data
            setEditFormData(prev => ({
                ...prev,
                grades: prev.grades.filter(gradeId => gradeId !== entryToRemove.gradeId),
                subjects: prev.subjects.filter(subjectId => !subjectIdsToRemove.includes(subjectId))
            }));
        }

        // Remove from subject handled
        setEditSubjectHandled(prev => prev.filter(entry => entry.id !== entryId));
        toast.info("Grade and associated subjects removed");
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        setError("");

        // Mark all fields as touched to show all errors
        const allTouched = {};
        Object.keys(editFormData).forEach(key => {
            allTouched[key] = true;
        });
        setTouched(allTouched);

        // Validate form before submission
        if (!validateForm()) {
            toast.error("Please fix the validation errors before submitting");
            return;
        }

        setEditLoading(true);

        try {
            // Format the data properly for your backend
            const submitData = {
                teacher_name: editFormData.teacher_name.trim(),
                teacher_email: editFormData.teacher_email.trim(),
                teacher_mobile: editFormData.teacher_mobile.trim(),
                gender: editFormData.gender,
                dateOfBirth: editFormData.dateOfBirth,
                dateOfJoining: editFormData.dateOfJoining,
                department: editFormData.department.trim(),
                designation: editFormData.designation.trim(),
                address: editFormData.address.trim(),
                role: editFormData.role,
                medium: editFormData.medium,
                boardId: editFormData.boardId,
                status: editFormData.status,
                grades: editFormData.grades,
                subjects: editFormData.subjects,
                subjectHandled: editSubjectHandled.map(entry => ({
                    gradeId: entry.gradeId,
                    streamId: entry.streamId || null,
                    groupId: entry.groupId || null,
                    subjects: entry.subjects.map(sub => sub.id)
                }))
            };

            const result = await dispatch(updateUserManagement({
                teacherId: editTeacherDetail._id,
                data: submitData
            })).unwrap();

            if (result.statusCode === 200 || result.statusCode === 201 || result.success) {
                toast.success(result.msg || result.message || "Teacher updated successfully");
                setTimeout(() => {
                    navigate("/academic-coordinator/user-management");
                }, 1500);
            } else {
                throw new Error(result.msg || "Failed to update teacher");
            }
        } catch (error) {
            const errorMessage = error.msg || error.message || error.data?.message || "Something went wrong while updating";
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setEditLoading(false);
        }
    };

    const canShowEditSubjects = () => {
        if (!editFormData.boardId || !editCurrentGrade) return false;
        if (isHigherSecondary(editCurrentGrade)) return editFormData.streamId && editFormData.groupId;
        return true;
    };

    const getEditSubjectLoadingMessage = () => {
        if (!editFormData.boardId) return "Select a board to see subjects";
        if (!editCurrentGrade) return "Select a grade to see subjects";
        if (isHigherSecondary(editCurrentGrade)) {
            if (!editFormData.streamId) return "Select a stream to see subjects";
            if (!editFormData.groupId) return "Select a group to see subjects";
        }
        return "Loading subjects...";
    };

    if (loading) {
        return (
            <div className="dashboard">
                <Navbar toggleSidebar={toggleSidebar} />
                <div id="wrapper" className={isToggled ? "toggled" : ""}>
                    <Sidebar isToggled={isToggled} />
                    <div id="page-content-wrapper">
                        <div className="container mt-5">
                            <div className="text-center py-5">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                                <p className="mt-2">Loading teacher data...</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard">
            <Navbar toggleSidebar={toggleSidebar} />
            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />
                <div id="page-content-wrapper">
                    <div className="container-fluid py-4 mt-3">
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5 className="fw-bold mb-0">Edit Teacher</h5>
                            <Button
                                variant="outline-secondary"
                                onClick={() => navigate("/academic-coordinator/user-management")}
                            >
                                Back to List
                            </Button>
                        </div>

                        {editTeacherDetail && (
                            <Row className="g-5">
                                {/* Left Side - Form */}
                                <Col xl={6} lg={6} md={12} xs={12}>
                                    <Form onSubmit={handleEditSubmit}>
                                        {/* Error Alert */}
                                        {error && (
                                            <Alert variant="danger" onClose={() => setError("")} dismissible>
                                                {error}
                                            </Alert>
                                        )}

                                        {/* Personal Information */}
                                        <h6 className="fw-bold mb-3" style={{ color: "#170645" }}>Personal Information</h6>

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Name</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Control
                                                    type="text"
                                                    name="teacher_name"
                                                    value={editFormData.teacher_name}
                                                    onChange={handleEditInputChange}
                                                    onBlur={handleBlur}
                                                    placeholder="Enter Name"
                                                    isInvalid={shouldShowError('teacher_name')}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.teacher_name}
                                                </Form.Control.Feedback>
                                            </Col>
                                        </Form.Group>

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>E-mail ID</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Control
                                                    type="email"
                                                    name="teacher_email"
                                                    value={editFormData.teacher_email}
                                                    onChange={handleEditInputChange}
                                                    onBlur={handleBlur}
                                                    placeholder="Enter E-mail ID"
                                                    isInvalid={shouldShowError('teacher_email')}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.teacher_email}
                                                </Form.Control.Feedback>
                                            </Col>
                                        </Form.Group>

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Phone Number</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Control
                                                    type="text"
                                                    name="teacher_mobile"
                                                    value={editFormData.teacher_mobile}
                                                    onChange={handleEditInputChange}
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

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Gender</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Select
                                                    name="gender"
                                                    value={editFormData.gender}
                                                    onChange={handleEditInputChange}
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

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Date of Birth</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Control
                                                    type="date"
                                                    name="dateOfBirth"
                                                    value={editFormData.dateOfBirth}
                                                    onChange={handleEditInputChange}
                                                    onBlur={handleBlur}
                                                    isInvalid={shouldShowError('dateOfBirth')}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.dateOfBirth}
                                                </Form.Control.Feedback>
                                            </Col>
                                        </Form.Group>

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Date of Joining</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Control
                                                    type="date"
                                                    name="dateOfJoining"
                                                    value={editFormData.dateOfJoining}
                                                    onChange={handleEditInputChange}
                                                    onBlur={handleBlur}
                                                    isInvalid={shouldShowError('dateOfJoining')}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.dateOfJoining}
                                                </Form.Control.Feedback>
                                            </Col>
                                        </Form.Group>

                                        {/* Professional Information */}
                                        <h6 className="fw-bold mb-3 mt-4" style={{ color: "#170645" }}>Professional Information</h6>

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Department</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Control
                                                    type="text"
                                                    name="department"
                                                    value={editFormData.department}
                                                    onChange={handleEditInputChange}
                                                    onBlur={handleBlur}
                                                    placeholder="Enter Department"
                                                    isInvalid={shouldShowError('department')}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.department}
                                                </Form.Control.Feedback>
                                            </Col>
                                        </Form.Group>

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Designation</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Control
                                                    type="text"
                                                    name="designation"
                                                    value={editFormData.designation}
                                                    onChange={handleEditInputChange}
                                                    onBlur={handleBlur}
                                                    placeholder="Enter Designation"
                                                    isInvalid={shouldShowError('designation')}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.designation}
                                                </Form.Control.Feedback>
                                            </Col>
                                        </Form.Group>

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Address</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Control
                                                    as="textarea"
                                                    rows={3}
                                                    name="address"
                                                    value={editFormData.address}
                                                    onChange={handleEditInputChange}
                                                    onBlur={handleBlur}
                                                    placeholder="Enter Address"
                                                    isInvalid={shouldShowError('address')}
                                                />
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.address}
                                                </Form.Control.Feedback>
                                            </Col>
                                        </Form.Group>

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Role</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Select
                                                    name="role"
                                                    value={editFormData.role}
                                                    onChange={handleEditInputChange}
                                                    onBlur={handleBlur}
                                                    isInvalid={shouldShowError('role')}
                                                >
                                                    <option value="">Select Role</option>
                                                    <option value="676ea0c49e2a3eab192ea82f">Teacher</option>
                                                </Form.Select>
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.role}
                                                </Form.Control.Feedback>
                                            </Col>
                                        </Form.Group>

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Medium</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Select
                                                    name="medium"
                                                    value={editFormData.medium}
                                                    onChange={handleEditInputChange}
                                                    onBlur={handleBlur}
                                                    isInvalid={shouldShowError('medium')}
                                                >
                                                    <option value="">Select Medium</option>
                                                    <option value="English Medium">English Medium</option>
                                                </Form.Select>
                                                <Form.Control.Feedback type="invalid">
                                                    {errors.medium}
                                                </Form.Control.Feedback>
                                            </Col>
                                        </Form.Group>

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Board</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Select
                                                    name="boardId"
                                                    value={editFormData.boardId}
                                                    onChange={handleEditInputChange}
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

                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm={4} style={{ fontSize: "14px" }}>Status</Form.Label>
                                            <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                            <Col sm={7}>
                                                <Form.Select
                                                    name="status"
                                                    value={editFormData.status}
                                                    onChange={handleEditInputChange}
                                                >
                                                    <option value={1}>Active</option>
                                                    <option value={0}>Inactive</option>
                                                </Form.Select>
                                            </Col>
                                        </Form.Group>

                                        {/* Subjects Management Section */}
                                        <h6 className="fw-bold mb-3 mt-4" style={{ color: "#170645" }}>Subjects Management</h6>

                                        <Row className="mb-3 py-3 px-2 rounded-3" style={{ backgroundColor: "#F2F3FF" }}>
                                            <Col md={12}>
                                                <div className="row mb-2">
                                                    <div className="col-4">
                                                        <Form.Label style={{ fontSize: "14px" }}>Grade</Form.Label>
                                                    </div>
                                                    <div className="col-1">:</div>
                                                    <div className="col-6">
                                                        <Form.Select
                                                            value={editCurrentGrade}
                                                            onChange={handleEditGradeChange}
                                                            disabled={!editFormData.boardId}
                                                        >
                                                            <option value="">Select Grade</option>
                                                            {gradeList.map(grade => (
                                                                <option key={grade._id} value={grade._id}>{grade.grade_name}</option>
                                                            ))}
                                                        </Form.Select>
                                                        {!editFormData.boardId && (
                                                            <small className="text-muted">Please select a board first</small>
                                                        )}
                                                    </div>
                                                </div>
                                            </Col>

                                            {/* Stream - Only visible for 11th and 12th grades */}
                                            {isHigherSecondary(editCurrentGrade) && (
                                                <Form.Group as={Row} className="mb-3">
                                                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Stream</Form.Label>
                                                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                                    <Col sm={7}>
                                                        <Form.Select
                                                            name="streamId"
                                                            value={editFormData.streamId}
                                                            onChange={handleEditInputChange}
                                                            required={isHigherSecondary(editCurrentGrade)}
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
                                            {isHigherSecondary(editCurrentGrade) && (
                                                <Form.Group as={Row} className="mb-3">
                                                    <Form.Label column sm={4} style={{ fontSize: "14px" }}>Group</Form.Label>
                                                    <Col sm={1} className="fw-bold d-flex align-items-center">:</Col>
                                                    <Col sm={7}>
                                                        <Form.Select
                                                            name="groupId"
                                                            value={editFormData.groupId}
                                                            onChange={handleEditInputChange}
                                                            required={isHigherSecondary(editCurrentGrade)}
                                                            disabled={!editFormData.streamId}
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
                                                        {!canShowEditSubjects() ? (
                                                            <div className="text-muted">
                                                                {getEditSubjectLoadingMessage()}
                                                            </div>
                                                        ) : fetchingSubjects ? (
                                                            <div className="text-muted">Loading subjects...</div>
                                                        ) : subjectList.length === 0 ? (
                                                            <div className="text-muted">No subjects available for this selection</div>
                                                        ) : (
                                                            <div className="d-flex flex-wrap gap-3">
                                                                {subjectList.map(subject => (
                                                                    <div key={subject._id} className="d-flex align-items-center">
                                                                        <Form.Check
                                                                            type="checkbox"
                                                                            id={`subject-${subject._id}`}
                                                                            // FIXED: Use the new isSubjectChecked function
                                                                            checked={isSubjectChecked(subject._id)}
                                                                            onChange={() => handleEditCheckboxChange(subject._id)}
                                                                            label={subject.title}
                                                                        />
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
                                            {getEditCurrentSelections().length > 0 && (
                                                <Col md={12}>
                                                    <div className="alert alert-info py-2 mb-3">
                                                        <small>
                                                            <strong>{getEditCurrentSelections().length} subject(s) selected</strong> -
                                                            Click "Add" to include them for this grade
                                                        </small>
                                                    </div>
                                                </Col>
                                            )}

                                            <div className="d-flex justify-content-end gap-2">
                                                {/* Clear selection button */}
                                                {getEditCurrentSelections().length > 0 && (
                                                    <Button
                                                        type="button"
                                                        variant="outline-secondary"
                                                        size="sm"
                                                        onClick={() => {
                                                            setEditSubjectSelections(prev => ({
                                                                ...prev,
                                                                [editCurrentGrade]: []
                                                            }));
                                                        }}
                                                    >
                                                        Clear Selection
                                                    </Button>
                                                )}

                                                <Button
                                                    type="button"
                                                    className="btn btn-custom"
                                                    onClick={handleEditAddSubjects}
                                                    disabled={!canShowEditSubjects() || getEditCurrentSelections().length === 0 || fetchingSubjects}
                                                >
                                                    Add Subjects
                                                </Button>
                                            </div>
                                        </Row>

                                        {/* Submit Buttons */}
                                        <div className="mt-4 d-flex flex-wrap justify-content-start gap-3">
                                            <Button
                                                type="submit"
                                                disabled={editLoading}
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
                                                {editLoading ? "Updating..." : "Update"}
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
                                                disabled={editLoading}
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
                                            {editSubjectHandled.length === 0 ? (
                                                <p className="text-muted text-center py-4">No subjects added yet</p>
                                            ) : (
                                                editSubjectHandled.map((entry) => (
                                                    <div key={entry.id} className="mb-4">
                                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                                            <h6 className="fw-bold mb-0" style={{ color: "#170645" }}>
                                                                {entry.grade} - {entry.board}
                                                            </h6>
                                                            <span
                                                                style={{ color: "#dc3545", cursor: "pointer", fontSize: "18px" }}
                                                                onClick={() => removeEditEntry(entry.id)}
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
                                                                                    <span
                                                                                        onClick={() => removeEditSubject(entry.id, sub.id)}
                                                                                        style={{
                                                                                            color: "#dc3545",
                                                                                            cursor: "pointer",
                                                                                            marginLeft: "5px",
                                                                                            fontSize: "16px",
                                                                                            display: "flex",
                                                                                            alignItems: "center",
                                                                                            justifyContent: "center",
                                                                                        }}
                                                                                        title="Remove subject"
                                                                                    >
                                                                                        <IoIosClose />
                                                                                    </span>
                                                                                </Badge>
                                                                            </div>
                                                                        ))
                                                                    )}
                                                                </div>
                                                            </Col>
                                                        </Row>
                                                        {editSubjectHandled.length > 1 && (
                                                            <hr className="mt-3 border-2" style={{ borderColor: "#D5D5D5" }} />
                                                        )}
                                                    </div>
                                                ))
                                            )}

                                            {/* Summary Information */}
                                            {editSubjectHandled.length > 0 && (
                                                <div className="mt-3 p-3 rounded" style={{ backgroundColor: "#e9ecef", border: "1px solid #ced4da" }}>
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <span className="fw-semibold" style={{ fontSize: "14px" }}>
                                                            Total Grades: <Badge bg="primary">{editSubjectHandled.length}</Badge>
                                                        </span>
                                                        <span className="fw-semibold" style={{ fontSize: "14px" }}>
                                                            Total Subjects: <Badge bg="success">{editFormData.subjects.length}</Badge>
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </Card>
                                </Col>
                            </Row>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditTeacher;