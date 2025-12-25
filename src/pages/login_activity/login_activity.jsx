import React, { useState } from "react";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import Navbar from "../../layouts/navbar.jsx";
import "../../assets/styles/dashboard.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { GoSearch } from "react-icons/go";
import { FaFilter, FaCalendarAlt } from "react-icons/fa";
import { Dropdown, Table, Form, Card, Button } from "react-bootstrap";
import { teacher_activity_log } from "../../apiServices/apiConfig.js";
import { useAuth } from "../../hooks/authController.jsx";
import Pagination from "../../components/Pagination.jsx";


const Login_Activity = () => {
  const{user}=useAuth();
  const [isToggled, setIsToggled] = React.useState(false);
  const [activities, setActivities] = React.useState([]);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(0);
  const [loading, setLoading] = React.useState(false);
  const [selectedDates, setSelectedDates] = React.useState(null);
  
  const [showCalendar, setShowCalendar] = React.useState(false);
  const [startDate, setStartDate] = React.useState("");
  const [endDate, setEndDate] = React.useState("");

  React.useEffect(() => {
    if (user) {
      fetchAllActivities(currentPage);
    }
  }, [selectedDates, user, currentPage]);

  const toggleSidebar = () => setIsToggled((prev) => !prev);

  const fetchAllActivities = async (page = 1) => {
    setLoading(true);
    try {
      const response = await teacher_activity_log({
        teacherId: user?._id,
        currentPage: page,
        limit: 10,
        dates: selectedDates || []
      });

      if (response.success) {
        setActivities(response.data);
        setTotalPages(response.pagination.totalPages);
      }
    } catch (error) {
      console.error("Error fetching activities:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTodayFilter = () => {
    const today = new Date().toISOString().split("T")[0];
    setSelectedDates([today, today]);
    setCurrentPage(1);
  };

  const handleWeekFilter = () => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 6);
    setSelectedDates([
      startDate.toISOString().split("T")[0],
      endDate.toISOString().split("T")[0],
    ]);
    setCurrentPage(1);
  };

  const handleMonthFilter = () => {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 29);
    setSelectedDates([
      startDate.toISOString().split("T")[0],
      endDate.toISOString().split("T")[0],
    ]);
    setCurrentPage(1);
  };

  const handleCalendarFilter = async () => {
    if (startDate && endDate) {
      setSelectedDates([startDate, endDate]);
      setCurrentPage(1);
      setShowCalendar(false);
    }
  };

  const getTodayDate = () => {
    return new Date().toISOString().split("T")[0];
  };

  const parseActivityString = (str) => {
    const parts = str.split(/\s{2,}/);
    return {
      date: parts[0],
      startTime: parts[1],
      endTime: parts[2],
      duration: parts[3]
    };
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container py-4 mt-3">
            {/* Title */}
            <motion.h5
              className="fw-bold mb-3"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              Login Activity
            </motion.h5>

            {/* Search & Filter */}
            <motion.div
              className="mt-5 mb-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="d-flex justify-content-end align-items-center gap-2 mb-3">
                <Button
                  className="p-2 text-dark btn-sm bg-white"
                  style={{ border: "1px solid #070759" }}
                >
                  <FaFilter />
                </Button>
                <Button
                  className="p-2 text-dark btn-sm bg-white"
                  style={{ border: "1px solid #070759" }}
                  onClick={handleTodayFilter}
                >
                  Today
                </Button>
                <Button
                  className="p-2 text-dark btn-sm bg-white"
                  style={{ border: "1px solid #070759" }}
                  onClick={handleWeekFilter}
                >
                  Week
                </Button>
                <Button
                  className="p-2 text-dark btn-sm bg-white"
                  style={{ border: "1px solid #070759" }}
                  onClick={handleMonthFilter}
                >
                  Month
                </Button>
                <Button
                  className="p-2 text-dark btn-sm bg-white"
                  style={{ border: "1px solid #070759" }}
                  onClick={() => setShowCalendar(!showCalendar)}
                >
                  <FaCalendarAlt />
                </Button>
              </div>

              {showCalendar && (
                <div className="p-3 border rounded-3 mb-3 bg-light" style={{ maxWidth: "400px" }}>
                  <div className="mb-3">
                    <Form.Label className="fw-bold mb-2">Start Date</Form.Label>
                    <Form.Control
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      max={getTodayDate()}
                    />
                  </div>

                  <div className="mb-3">
                    <Form.Label className="fw-bold mb-2">End Date</Form.Label>
                    <Form.Control
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      max={getTodayDate()}
                      placeholder="dd-mm-yyyy"
                    />
                  </div>

                  <div className="d-flex gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleCalendarFilter}
                      disabled={!startDate || !endDate}
                    >
                      Apply Filter
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setShowCalendar(false);
                        setStartDate("");
                        setEndDate("");
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Table */}
            <motion.div
              className="table-responsive rounded-4 border"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Table hover className="align-middle mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="small fw-bold">
                      <div className="d-flex align-items-center gap-2">
                        <span>S.No</span>
                      </div>
                    </th>
                    <th>Date</th>
                    <th>Start Time</th>
                    <th>Ending Time</th>
                    <th>Total Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan="5" className="text-center py-4">Loading...</td>
                    </tr>
                  ) : activities.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-4">No activities found</td>
                    </tr>
                  ) : (
                    activities.map((activity, idx) => {
                      const { date, startTime, endTime, duration } = parseActivityString(activity);
                      const serialNumber = (currentPage - 1) * 10 + idx + 1;
                      return (
                        <motion.tr
                          key={idx}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6, delay: 0.1 * idx }}
                        >
                          <td className="px-3 py-2 align-middle">
                            <div className="d-flex align-items-center gap-2">
                              <span>{serialNumber}</span>
                            </div>
                          </td>
                          <td className="px-3 py-2">{date}</td>
                          <td className="px-3 py-2">{startTime}</td>
                          <td className="px-3 py-2">{endTime || "--"}</td>
                          <td className="px-3 py-2">{duration || "--"}</td>
                        </motion.tr>
                      );
                    })
                  )}
                </tbody>
              </Table>
            </motion.div>

            {/* Pagination */}
            {!loading && activities.length > 0 && totalPages > 1 && (
              <motion.div
                className="d-flex justify-content-end align-items-center mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                <ul className="pagination pagination-sm">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    setCurrentPage={setCurrentPage}
                  />
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login_Activity;