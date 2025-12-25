import React, { useEffect, useState } from "react";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import Navbar from "../../layouts/navbar.jsx";
import Pagination from "../../components/Pagination.jsx";
import "../../assets/styles/dashboard.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { GoSearch } from "react-icons/go";
import { Dropdown, Table, Form, Card, Button, Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { fetchTeacherCordinatorLiveHistory } from "../../redux/slice/liveClassSlice.js";

const Live_History = () => {
  const [isToggled, setIsToggled] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  
  const toggleSidebar = () => setIsToggled((prev) => !prev);
  const dispatch = useDispatch();

  const {
    coordinatorHistoryData,
    coordinatorHistoryLoading,
    coordinatorHistoryError,
  } = useSelector((state) => state.liveClass);

  useEffect(() => {
    dispatch(
      fetchTeacherCordinatorLiveHistory({
        limit: 10,
        page: currentPage,
        searchTerm: searchTerm,
      })
    );
  }, [dispatch, currentPage, searchTerm]);

  console.log("Cordinator Live History Data:", coordinatorHistoryData);
  const live_history_data = coordinatorHistoryData?.data || [];
  const totalPages = coordinatorHistoryData?.totalPages || 1;
  console.log("Live History Data:", live_history_data);

  // Handle search
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Handle view details
  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid py-3 mt-3">
            {/* Title */}
            <motion.h5
              className="fw-bold mb-3"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              Live Class History
            </motion.h5>

            {/* Search */}
            <motion.div
              className="mt-5 mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="input-group" style={{ maxWidth: "250px" }}>
                <Form.Control
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={handleSearch}
                />
                <span className="input-group-text bg-white">
                  <GoSearch />
                </span>
              </div>
            </motion.div>

            {/* Loading State */}
            {coordinatorHistoryLoading && (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            )}

            {/* Error State */}
            {coordinatorHistoryError && (
              <div className="alert alert-danger" role="alert">
                Error loading data: {coordinatorHistoryError}
              </div>
            )}

            {/* Table */}
            {!coordinatorHistoryLoading && !coordinatorHistoryError && (
              <motion.div
                className="table-responsive rounded-4 border"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <Table striped hover className="align-middle mb-0">
                  <thead className="bg-light">
                    <tr>
                      <th className="small fw-bold">S.No</th>
                      <th className="small fw-bold">Subject</th>
                      <th className="small fw-bold">Topic</th>
                      <th className="small fw-bold">Teacher Name</th>
                      <th className="small fw-bold">Date</th>
                      <th className="small fw-bold">Start Time</th>
                      <th className="small fw-bold">End Time</th>
                      <th className="small fw-bold">Board</th>
                      <th className="small fw-bold">Grade</th>
                      <th className="small fw-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {live_history_data.length === 0 ? (
                      <tr>
                        <td colSpan="10" className="text-center py-4">
                          No data available
                        </td>
                      </tr>
                    ) : (
                      live_history_data.map((item, index) => (
                        <motion.tr
                          key={item._id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                        >
                          <td className="px-3 py-2 align-middle">
                            <span>{(currentPage - 1) * 10 + index + 1}</span>
                          </td>
                          <td className="px-3 py-2">{item.subject || "N/A"}</td>
                          <td className="px-3 py-2">{item.topic || "N/A"}</td>
                          <td className="px-3 py-2">{item.teacher_name || "N/A"}</td>
                          <td className="px-3 py-2">{item.dateString || "N/A"}</td>
                          <td className="px-3 py-2">{item.startTime || "N/A"}</td>
                          <td className="px-3 py-2">{item.endTime || "N/A"}</td>
                          <td className="px-3 py-2">{item.board || "N/A"}</td>
                          <td className="px-3 py-2">{item.grade || "N/A"}</td>
                          <td className="px-3 py-2">
                            <div className="d-flex gap-2">
                              <Button
                                size="sm"
                                variant="outline-primary"
                                onClick={() => handleViewDetails(item)}
                              >
                                <FaEye />
                              </Button>
                            </div>
                          </td>
                        </motion.tr>
                      ))
                    )}
                  </tbody>
                </Table>
              </motion.div>
            )}

            {/* Pagination */}
            {!coordinatorHistoryLoading && live_history_data.length > 0 && (
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                loading={coordinatorHistoryLoading}
              />
            )}
          </div>
        </div>
      </div>

      {/* Details Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title className="text-dark fw-semibold fs-5">
            Live Class Details
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedItem && (
            <>
              <dl className="row">
                <dt className="col-sm-4 fw-semibold small">Subject:</dt>
                <dd className="col-sm-8 small">{selectedItem.subject || "N/A"}</dd>

                <dt className="col-sm-4 fw-semibold small">Topic:</dt>
                <dd className="col-sm-8 small">{selectedItem.topic || "N/A"}</dd>

                <dt className="col-sm-4 fw-semibold small">Teacher Name:</dt>
                <dd className="col-sm-8 small">{selectedItem.teacher_name || "N/A"}</dd>

                <dt className="col-sm-4 fw-semibold small">Teacher Email:</dt>
                <dd className="col-sm-8 small">{selectedItem.teacher_email || "N/A"}</dd>

                <dt className="col-sm-4 fw-semibold small">Date:</dt>
                <dd className="col-sm-8 small">{selectedItem.dateString || "N/A"}</dd>

                <dt className="col-sm-4 fw-semibold small">Start Time:</dt>
                <dd className="col-sm-8 small">{selectedItem.startTime || "N/A"}</dd>

                <dt className="col-sm-4 fw-semibold small">End Time:</dt>
                <dd className="col-sm-8 small">{selectedItem.endTime || "N/A"}</dd>

                <dt className="col-sm-4 fw-semibold small">Board:</dt>
                <dd className="col-sm-8 small">{selectedItem.board || "N/A"}</dd>

                <dt className="col-sm-4 fw-semibold small">Grade:</dt>
                <dd className="col-sm-8 small">{selectedItem.grade || "N/A"}</dd>

                <dt className="col-sm-4 fw-semibold small">Meeting ID:</dt>
                <dd className="col-sm-8 small">{selectedItem.meetingId || "N/A"}</dd>

                {selectedItem.status && (
                  <>
                    <dt className="col-sm-4 fw-semibold small">Status:</dt>
                    <dd className="col-sm-8 small">
                      <span
                        className={`badge ${
                          selectedItem.status === "completed" ? "bg-success" : "bg-warning"
                        }`}
                      >
                        {selectedItem.status === "completed" ? "Completed" : "Waiting"}
                      </span>
                    </dd>
                  </>
                )}
              </dl>

              {selectedItem.description && (
                <dl>
                  <dt className="col-sm-4 fw-semibold small">Description:</dt>
                  <dd className="col-sm-8 small my-2">{selectedItem.description}</dd>
                </dl>
              )}
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Live_History;