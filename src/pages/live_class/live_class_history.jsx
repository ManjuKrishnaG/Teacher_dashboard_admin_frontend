import React, { useEffect, useState } from "react";
import { Table, Form, Button, Modal, Row, Col } from "react-bootstrap";
import { FaEye } from "react-icons/fa";
import { motion } from "framer-motion";
import "../../assets/styles/dashboard.css";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTeacherLiveClassHistory,
  setSearchTerm
} from "../../redux/slice/liveClassSlice.js";
import { useDebounce } from "../../hooks/useDebounce.js";
import { GoSearch } from "react-icons/go";
import Navbar from "../../layouts/navbar.jsx";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import BoxLoader from "../../components/loader/BoxLoader.jsx";
import Pagination from "../../components/pagination.jsx";


const Live_class_history = () => {
  const [showEdit, setShowEdit] = useState(false);
  const [selectedMeeting, setSelectedMeeting] = useState(null);
  const [search, setSearch] = useState("");
  const [isToggled, setIsToggled] = useState(false);

  const debouncedSearch = useDebounce(search, 500);
  const dispatch = useDispatch();

  // Redux selectors
  const meetingHistory = useSelector(
    (state) => state.liveClass.meetingHistoryData?.data || []
  );
  const currentPage = useSelector(
    (state) => state.liveClass.meetingHistoryData?.currentPage || 1
  );
  const totalPages = useSelector(
    (state) => state.liveClass.meetingHistoryData?.totalPages || 1
  );
  const historyloading = useSelector((state) => state.liveClass.historyloading);
  const historyerror = useSelector((state) => state.liveClass.historyerror);
  const searchTerm = useSelector((state) => state.liveClass.searchTerm);

  const handleEditClose = () => setShowEdit(false);
  const handleEditShow = (meeting) => {
    setSelectedMeeting(meeting);
    setShowEdit(true);
  };
  const toggleSidebar = () => setIsToggled(!isToggled);

  // Fetch initial data
  useEffect(() => {
    dispatch(
      fetchTeacherLiveClassHistory({ limit: 10, page: 1, searchTerm: "" })
    );
  }, [dispatch]);

  // Handle search term changes
  useEffect(() => {
    if (debouncedSearch !== searchTerm) {
      dispatch(setSearchTerm(debouncedSearch));
      dispatch(
        fetchTeacherLiveClassHistory({ limit: 10, page: 1, searchTerm: debouncedSearch })
      );
    }
  }, [debouncedSearch, dispatch, searchTerm]);

  // Handle page change
  const handlePageChange = (page) => {
    dispatch(
      fetchTeacherLiveClassHistory({ limit: 10, page, searchTerm })
    );
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <motion.h5
                className="fw-bold"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                Live Class History
              </motion.h5>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="d-flex justify-content-end align-items-center mb-3">
                  <div className="input-group" style={{ maxWidth: "250px" }}>
                    <Form.Control
                      type="text"
                      placeholder="Search by topic, subject, board..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    <span className="input-group-text bg-white">
                      <GoSearch />
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="table-responsive rounded-4 border shadow-sm"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Table hover className="align-middle mb-0">
                <thead className="bg-light text-center">
                  <tr>
                    <th className="small fw-semibold">S.No</th>
                    <th className="text-start small fw-semibold">Title</th>
                    <th className="text-start small fw-semibold">Subject</th>
                    <th className="text-start small fw-semibold">Date</th>
                    <th className="text-start small fw-semibold">Board</th>
                    <th className="text-center small fw-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {historyloading  ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4">
                        <BoxLoader title={"Loading..."} />
                      </td>
                    </tr>
                  ) : meetingHistory.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center py-4 text-muted">
                        No data found
                      </td>
                    </tr>
                  ) : (
                    meetingHistory.map((meeting, index) => (
                      <motion.tr
                        key={meeting._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.05 }}
                      >
                       <td className="text-center">{(currentPage - 1) * 10 + index + 1}</td>

                        <td className="text-start px-3">{meeting.topic}</td>
                        <td className="text-start px-3">{meeting.subject}</td>
                        <td className="text-start px-3">{meeting.dateString}</td>
                        <td className="text-start px-3">{meeting.board}</td>
                        <td className="text-center">
                          <Button
                            variant="primary"
                            size="sm"
                            title="View"
                            onClick={() => handleEditShow(meeting)}
                          >
                            <FaEye />
                          </Button>
                          
                        </td>
                      </motion.tr>
                    ))
                  )}
                </tbody>
              </Table>
            </motion.div>

            {/* Pagination */}
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              loading={historyloading}
              setCurrentPage={handlePageChange}
            />

            {historyerror && (
              <div className="alert alert-danger mt-3" role="alert">
                {historyerror}
              </div>
            )}
          </div>

          {/* Details Modal */}
          <Modal show={showEdit} onHide={handleEditClose} centered>
            <Modal.Header closeButton>
              <Modal.Title>View Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {selectedMeeting && (
                <Form>
                  <Row className="mb-3 g-3">
                    {["subject", "topic", "board", "grade", "startTime", "dateString"].map((field, idx) => (
                      <Col md={12} key={idx}>
                        <Form.Group>
                          <Row>
                            <Col sm="4">
                              <Form.Label className="fw-bold small">{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                            </Col>
                            <Col sm="1">:</Col>
                            <Col sm="7">
                              <Form.Control
                                type="text"
                                value={selectedMeeting[field] || ""}
                                readOnly
                              />
                            </Col>
                          </Row>
                        </Form.Group>
                      </Col>
                    ))}
                  </Row>
                </Form>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleEditClose}>
                Close
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      </div>
    </div>
  );
};

export default Live_class_history;
