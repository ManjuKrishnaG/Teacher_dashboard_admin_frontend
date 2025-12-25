import Navbar from "../../layouts/navbar";
import Sidebar from "../../layouts/sidebar";
import { useDispatch, useSelector } from "react-redux";
import { userManagementGet, deleteUserManagement, updateUserManagement, getBoardList, getGradeList, getStreamList, getGroupList, getSubjectList } from "../../redux/slice/userManagementSlice";
import { useDebounce } from "../../hooks/useDebounce.js";
import React, { useState, useEffect, useCallback } from "react";
import { toastSuccess, toastError } from "../../utils/toastUtils";
import { Form, Row, Col, Badge, Card, Alert, Button } from "react-bootstrap";
import { IoIosClose } from "react-icons/io";
import { FaSquareMinus } from "react-icons/fa6";
import { toast } from "react-toastify";
import { useParams, useNavigate } from "react-router-dom";
import Pagination from "../../components/pagination.jsx";


const User_Management = () => {
    const [isToggled, setIsToggled] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [showViewModal, setShowViewModal] = useState(false);
    const [limit] = useState(10);
    const [selectedTeacher, setSelectedTeacher] = useState(null);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const navigate = useNavigate();

    const dispatch = useDispatch();

    const {
        userManagementData,
        loading,
        error,
        totalPages,
        totalTeachers,
        boardList,
        gradeList,
        streamList,
        groupList,
        subjectList
    } = useSelector((state) => state.userManagement);

    const teachers = userManagementData?.data || userManagementData || [];

    // Debounced search
    const debouncedSearch = useDebounce(searchQuery, 500);

    const toggleSidebar = () => setIsToggled((prev) => !prev);

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    const handleSearch = () => {
        setCurrentPage(1);
    };

    // Fetch user management data
    const fetchUserManagementData = useCallback(() => {
        const payload = {
            page: currentPage,
            limit: limit,
            search: debouncedSearch || ""
        };
        dispatch(userManagementGet(payload));
    }, [dispatch, currentPage, limit, debouncedSearch]);

    // Fetch data when page or search term changes
    useEffect(() => {
        fetchUserManagementData();
    }, [fetchUserManagementData]);

    // Reset to page 1 when search term changes
    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearch]);

    // Handle status toggle
    const handleStatusToggle = (teacher) => {
        console.log("Toggle status for:", teacher);
    };

    const teacherDetailViewClick = (teacher) => {
        setSelectedTeacher(teacher);
        setShowViewModal(true);
    };

    // Close view modal
    const closeTeacherViewModal = () => {
        setShowViewModal(false);
        setSelectedTeacher(null);
    };

    // Utility function to format date safely
    const formatDate = (date) => {
        if (!date) return "N/A";
        try {
            return new Date(date).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            });
        } catch (err) {
            return "Invalid Date";
        }
    };

    const confirmDelete = async () => {
        if (!selectedTeacher) return;

        try {
            const result = await dispatch(deleteUserManagement(selectedTeacher._id)).unwrap();

            if (result.statusCode === 201) {
                toastSuccess(result.msg || "teacher data deleted successfully");
                setShowDeleteModal(false);
                dispatch(userManagementGet({
                    page: currentPage,
                    limit: 10,
                    search: debouncedSearch
                }));
            } else {
                toastError(result.msg || "Failed to delete teacher data");
            }
        } catch (error) {
            toastError(error.msg || "Something went wrong while deleting");
        } finally {
            setSelectedTeacher(null);
        }
    };

    // Close modals
    const closeViewModal = () => {
        setSelectedTeacher(null);
    };

    const closeDeleteModal = () => {
        setShowDeleteModal(false);
        setSelectedTeacher(null);
    };

    const openDeleteModal = (teacher) => {
        setSelectedTeacher(teacher);
        setShowDeleteModal(true);
    };


    // Check if current grade is 11th or 12th
    const isHigherSecondary = (gradeId) => {
        if (!gradeList || gradeList.length === 0) return false;
        const grade = gradeList.find(g => g._id === gradeId);
        if (!grade) return false;
        return grade.grade_name.includes("11th") || grade.grade_name.includes("12th");
    };

    return (
        <div className="dashboard">
            <Navbar toggleSidebar={toggleSidebar} />

            <div id="wrapper" className={isToggled ? "toggled" : ""}>
                <Sidebar isToggled={isToggled} />

                <div id="page-content-wrapper">
                    <div className="container mt-5">
                        <div className="d-flex justify-content-between w-100 mt-4">
                            <p className="fw-semibold fs-5">User Management</p>

                            <div className="text-center">
                                <a
                                    href="/academic-coordinator/user-management/add"
                                    className="btn px-3 me-2 py-2"
                                    style={{
                                        background: "#170645",
                                        color: "#fff",
                                        fontSize: "14px",
                                    }}
                                >
                                    <i className="fa-solid fa-plus text-white"></i>Add Users Management
                                </a>
                            </div>
                        </div>

                        <div className="card">
                            <div
                                className="card-header text-white d-flex justify-content-between align-items-center"
                                style={{ backgroundColor: "#170645" }}
                            >
                                <p className="mb-0">User Management Details</p>

                                <div className="d-flex">
                                    <input
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        type="text"
                                        className="form-control me-2"
                                        placeholder="Search"
                                    />
                                    <button className="btn btn-light me-2" onClick={handleSearch}>
                                        <i className="fas fa-search"></i>
                                    </button>
                                    <button className="btn btn-light">
                                        <i className="fa-solid fa-filter" style={{ color: "#170645" }}></i>
                                    </button>
                                </div>
                            </div>

                            <div className="table-responsive">
                                <table className="table table-striped mb-0">
                                    <thead className="table-dark">
                                        <tr className="bg-light text-dark">
                                            <th className="p-2 text-dark small">S.No</th>
                                            <th className="p-2 text-dark small">Name</th>
                                            <th className="p-2 text-dark small">Gender</th>
                                            <th className="p-2 text-dark small">Board</th>
                                            <th className="p-2 text-dark small">Location</th>
                                            <th className="p-2 text-dark small">Status</th>
                                            {/* <th className="p-2 text-dark small">Active/Inactive</th> */}
                                            <th className="p-2 text-dark small">Actions</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {loading && (
                                            <tr>
                                                <td className="text-center" colSpan="8">
                                                    <div className="spinner-border text-primary" role="status">
                                                        <span className="visually-hidden">Loading...</span>
                                                    </div>
                                                    <p className="mt-2 small">Loading teachers...</p>
                                                </td>
                                            </tr>
                                        )}

                                        {error && (
                                            <tr>
                                                <td className="text-center text-danger" colSpan="8">
                                                    Error: {error}
                                                </td>
                                            </tr>
                                        )}

                                        {!loading && !error && teachers.length > 0 ? (
                                            teachers.map((teacher, index) => (
                                                <tr key={teacher._id}>
                                                    <td>{(currentPage - 1) * limit + index + 1}</td>
                                                    <td>{teacher.teacher_name}</td>
                                                    <td>{teacher.gender}</td>
                                                    <td>{teacher.board?.board_name || "N/A"}</td>
                                                    <td>{teacher.address}</td>
                                                    <td>
                                                        <span className={`badge ${teacher.status === 1 ? "bg-success" : "bg-danger"}`}>
                                                            {teacher.status === 1 ? "Active" : "Inactive"}
                                                        </span>
                                                    </td>
                                                    {/* <td className="text-center">
                                                        <div className="action-container w-100 d-flex justify-content-center">
                                                            <div className="checkbox">
                                                                <input
                                                                    type="checkbox"
                                                                    id={`toggle-${teacher._id}`}
                                                                    checked={teacher.status === 1}
                                                                    onChange={() => handleStatusToggle(teacher)}
                                                                />
                                                                <label htmlFor={`toggle-${teacher._id}`} className="checkbox-container">
                                                                    <div className="mark"></div>
                                                                </label>
                                                            </div>
                                                        </div>
                                                    </td> */}
                                                    <td>
                                                        <button className="btn btn-primary btn-sm" onClick={() => teacherDetailViewClick(teacher)}>
                                                            <i className="fas fa-eye"></i>
                                                        </button>
                                                        <button
                                                            className="btn btn-warning text-white btn-sm mx-2"
                                                            onClick={() => navigate(`/academic-coordinator/user-management/update/${teacher._id}`)}
                                                        >
                                                            <i className="fas fa-edit"></i>
                                                        </button>
                                                        <button className="btn btn-danger btn-sm" onClick={() => openDeleteModal(teacher)} title="Delete teacher">
                                                            <i className="fas fa-trash"></i>
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            !loading && !error && (
                                                <tr>
                                                    <td className="text-center" colSpan="8">No teachers found</td>
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Pagination */}
                            {!loading && teachers.length > 0 && totalPages > 1 && (
                                <div className="card-footer">
                                    <Pagination
                                        totalPages={totalPages}
                                        currentPage={currentPage}
                                        setCurrentPage={setCurrentPage}
                                        loading={loading}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* View Modal */}
            {showViewModal && selectedTeacher && (
                <div
                    className="modal fade show d-block"
                    style={{ background: "rgba(0,0,0,0.5)" }}
                    tabIndex="-1"
                >
                    <div className="modal-dialog modal-dialog-centered modal-xl">
                        <div className="modal-content p-4">
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <h6 className="mb-0 fw-bold">Teacher Details</h6>
                                <button
                                    type="button"
                                    className="btn-close"
                                    onClick={closeTeacherViewModal}
                                    aria-label="Close"
                                ></button>
                            </div>

                            <div className="row">
                                {/* Left Column - Personal Information */}
                                <div className="col-md-6">
                                    {/* Profile Image */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Profile Image</div>
                                        <div className="col-8">
                                            {selectedTeacher.profileImage ? (
                                                <img
                                                    src={selectedTeacher.profileImage}
                                                    alt="Profile"
                                                    style={{ width: "100px", height: "100px", objectFit: "cover" }}
                                                    className="rounded border"
                                                />
                                            ) : (
                                                <span className="small text-muted">No image available</span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Teacher Name */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Full Name</div>
                                        <div className="col-8 small">{selectedTeacher.teacher_name}</div>
                                    </div>

                                    {/* Email */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Email</div>
                                        <div className="col-8 small">{selectedTeacher.teacher_email}</div>
                                    </div>

                                    {/* Phone */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Phone</div>
                                        <div className="col-8 small">+91 {selectedTeacher.teacher_mobile}</div>
                                    </div>

                                    {/* Gender */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Gender</div>
                                        <div className="col-8 small">{selectedTeacher.gender}</div>
                                    </div>

                                    {/* Date of Birth */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Date of Birth</div>
                                        <div className="col-8 small">{formatDate(selectedTeacher.dateOfBirth)}</div>
                                    </div>


                                </div>

                                {/* Right Column - Professional Information */}
                                <div className="col-md-6">
                                    {/* Board */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Board</div>
                                        <div className="col-8 small">{selectedTeacher.board?.board_name || "N/A"}</div>
                                    </div>

                                    {/* Medium */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Medium</div>
                                        <div className="col-8 small">{selectedTeacher.medium || "N/A"}</div>
                                    </div>

                                    {/* Role */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Role</div>
                                        <div className="col-8 small">{selectedTeacher.role?.role_name || "N/A"}</div>
                                    </div>

                                    {/* Department */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Department</div>
                                        <div className="col-8 small">{selectedTeacher.department}</div>
                                    </div>

                                    {/* Designation */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Designation</div>
                                        <div className="col-8 small">{selectedTeacher.designation}</div>
                                    </div>

                                    {/* Date of Joining */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Date of Joining</div>
                                        <div className="col-8 small">{formatDate(selectedTeacher.dateOfJoining)}</div>
                                    </div>

                                    {/* Status */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Status</div>
                                        <div className="col-8">
                                            <span className={`badge ${selectedTeacher.status === 1 ? "bg-success" : "bg-danger"}`}>
                                                {selectedTeacher.status === 1 ? "Active" : "Inactive"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Zoom Information */}
                                    <div className="row mb-3">
                                        <div className="col-4 fw-semibold small">Zoom License</div>
                                        <div className="col-8 small">
                                            {selectedTeacher.hasZoomLicense ? "Yes" : "No"}
                                            {selectedTeacher.zoomUserId && (
                                                <div className="mt-1">
                                                    <small className="text-muted">User ID: {selectedTeacher.zoomUserId}</small>
                                                    <br />
                                                    <small className="text-muted">Type: {selectedTeacher.zoomUserType === 2 ? "Licensed" : "Basic"}</small>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Address */}
                            <div className="row mb-3">
                                <div className="col-2 fw-semibold small">Address</div>
                                <div className="col-10 small">{selectedTeacher.address}</div>
                            </div>

                            {/* Subjects Handled - Detailed View */}
                            <div className="row mb-4">
                                <div className="col-12">
                                    <div className="fw-semibold small mb-2">Subjects Handled</div>
                                    <div className="border rounded p-3">
                                        {selectedTeacher.subjectHandled && selectedTeacher.subjectHandled.length > 0 ? (
                                            <div className="row">
                                                {selectedTeacher.subjectHandled.map((handled, index) => (
                                                    <div key={handled._id || index} className="col-md-6 mb-3">
                                                        <div className="card border-0 bg-light">
                                                            <div className="card-body p-3">
                                                                <h6 className="card-title mb-2 text-primary">
                                                                    {handled.grade?.grade_name || `Grade ${index + 1}`}
                                                                </h6>
                                                                {handled.subject && handled.subject.length > 0 ? (
                                                                    <div className="d-flex flex-wrap gap-1">
                                                                        {handled.subject.map((sub, subIndex) => (
                                                                            <span
                                                                                key={sub._id || subIndex}
                                                                                className="badge bg-secondary me-1 mb-1"
                                                                            >
                                                                                {sub.title}
                                                                            </span>
                                                                        ))}
                                                                    </div>
                                                                ) : (
                                                                    <span className="text-muted small">No subjects assigned</span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center text-muted py-3">
                                                No subjects assigned to this teacher
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Timestamps */}
                            <div className="row mb-4">
                                <div className="col-md-6">
                                    <div className="row">
                                        <div className="col-6 fw-semibold small">Created Date</div>
                                        <div className="col-6 small">{formatDate(selectedTeacher.createdAt)}</div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="row">
                                        <div className="col-6 fw-semibold small">Last Updated</div>
                                        <div className="col-6 small">{formatDate(selectedTeacher.updatedAt)}</div>
                                    </div>
                                </div>
                            </div>

                            {/* Close Button */}
                            <div className="text-end">
                                <button
                                    className="btn btn-custom"
                                    onClick={closeTeacherViewModal}
                                    style={{
                                        background: "#170645",
                                        color: "#fff",
                                        border: "none",
                                        padding: "8px 20px",
                                        borderRadius: "4px"
                                    }}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}


            {/* Delete Modal */}
            {showDeleteModal && selectedTeacher && (
                <div
                    className="modal fade show d-block"
                    style={{ background: "rgba(0,0,0,0.5)" }}
                    tabIndex="-1"
                >
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content p-4">
                            <h6 className="fw-semibold mb-4">Delete Teacher Detail</h6>
                            <p className="text-center mb-4">
                                Are you sure you want to delete "{selectedTeacher?.teacher_name}"?
                            </p>
                            <div className="w-100 d-flex justify-content-center mb-4">
                                <div
                                    className="alert alert-danger alert-dismissible fade show m-0 text-center p-2 w-75"
                                    role="alert"
                                >
                                    <p className="text-center text-muted mb-0 small">
                                        <i
                                            className="fas fa-exclamation-triangle text-danger"
                                            style={{ backgroundColor: "transparent" }}
                                        ></i>{" "}
                                        You cannot recover the data after deleting.
                                    </p>
                                </div>
                            </div>
                            <div className="modal-footer d-flex justify-content-center">

                                <button
                                    onClick={confirmDelete}
                                    type="button"
                                    className="btn btn-custom"
                                    disabled={deleteLoading}
                                >
                                    {deleteLoading ? "Deleting..." : "Delete"}
                                </button>
                                <button
                                    type="button"
                                    className="btn border border-2"
                                    data-bs-dismiss="modal"
                                    onClick={closeDeleteModal}
                                    disabled={deleteLoading}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                .checkbox { display: flex; align-items: center; }
                .checkbox input[type=checkbox] { display: none; }
                .checkbox-container {
                    position: relative; width: 50px; height: 25px; border-radius: 12.5px;
                    background-color: #ccc; transition: background-color 0.3s ease-in-out;
                    box-shadow: inset 1px 1px 2px rgba(0, 0, 0, 0.4); cursor: pointer;
                }
                .checkbox input[type=checkbox]:checked + .checkbox-container { background-color: #170645; }
                .mark {
                    position: absolute; left: 3px; top: 3.5px; height: 18px; width: 18px;
                    border-radius: 50%; background-color: white; transition: all 0.3s ease-in-out;
                    box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);
                }
                .checkbox input[type=checkbox]:checked + .checkbox-container .mark { left: 27px; }
                .modal-xl { max-width: 1200px; }
                .text-truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
            `}</style>
        </div>
    );
};

export default User_Management;