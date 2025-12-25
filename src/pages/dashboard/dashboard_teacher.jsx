import React, { useState, useEffect, useRef } from "react";

import {
  ProgressBar,
  Button,
  Dropdown,
  Table,
  Form,
  Card,
} from "react-bootstrap";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import Navbar from "../../layouts/navbar.jsx";
import "../../assets/styles/dashboard.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Line, Bar } from "react-chartjs-2";
import { Doughnut } from "react-chartjs-2";
import { FaEye, FaEdit, FaTrash } from "react-icons/fa";
import { GoSearch } from "react-icons/go";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";


ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);
ChartJS.register(ArcElement, Tooltip, Legend);
import { useDispatch, useSelector } from "react-redux";
import {teacher_live_class_count } from "../../redux/slice/userManagementSlice";


function Teacher_Dashboard() {
  const subjects = [
    { name: "Maths", total: 35, completed: 25 },
    { name: "Science", total: 38, completed: 25 },
    { name: "Tamil", total: 26, completed: 25 },
    { name: "English", total: 38, completed: 20 },
    { name: "Social Science", total: 27, completed: 25 },
    { name: "Maths", total: 30, completed: 5 },
  ];
  const dispatch = useDispatch();

  const { teacherliveClassCountData, loading, error } = useSelector(
    (state) => state.userManagement
  );
  
  const authState = useSelector((state) => state.auth);
  const { loginData, loginLoading, user } = authState;
  const teacherId = loginData?.userDetails?._id
  const teacherName = loginData?.userDetails?.teacher_name

  
const fetch_live_list_counts = async () => {
    try {
      const response = await dispatch(teacher_live_class_count({teacherId:teacherId}));
      
    } catch (err) {
      console.error("Error fetching wellness", err);
    }
  };

  useEffect(() => {
    fetch_live_list_counts();
  }, []);

  const getStatus = (completed, total) => {
    const percent = Math.round((completed / total) * 100);
    let variant = "success";
    if (percent < 60) variant = "danger";
    else if (percent < 70) variant = "warning";
    return { percent, variant };
  };

  const lineData = {
    labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        label: "Hours",
        data: [6, 7, 5, 8, 7, 9, 4],
        fill: false,
        borderColor: "#060D55",
        tension: 0.3,
      },
    ],
  };

  const data = {
    labels: ["Active", "Inactive", "Live"],
    datasets: [
      {
        data: [12, 3, 5],
        backgroundColor: ["#554A9B", "#006EDC", "#0CCFF7"],
        borderWidth: 1,
        borderRadius: 10,
        cutout: "70%",
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container py-4 mt-3">
            <div className="mb-4">
              <h4 className="fw-bold mb-0">Hi {teacherName}</h4>
              <small className="text-muted fw-semibold">
                {new Date().toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  weekday: "long",
                })}
              </small>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="row g-4 py-3 mb-4"
            >
              {/* Total Bookings */}
              <motion.div
                className="col-md-3"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex align-items-center mb-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: 40,
                        height: 40,
                        backgroundColor: "#f7e2e7",
                      }}
                    >
                      <img
                        src="/icon/time.png"
                        alt=""
                        style={{ width: "20px" }}
                      />
                    </div>
                    <h5 className="fw-bold small ms-3 mb-0">Total Live Class</h5>
                  </div>
                  <h3 className="fw-bold">
                    {teacherliveClassCountData?.totalLiveClasses} 
                    
                  </h3>
                  
                </Card>
              </motion.div>

              {/* Approved Booking */}
              <motion.div
                className="col-md-3"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex align-items-center mb-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: 40,
                        height: 40,
                        backgroundColor: "#e6eafd",
                      }}
                    >
                      <img
                        src="/icon/progress.png"
                        alt=""
                        style={{ width: "20px" }}
                      />
                    </div>
                    <h5 className="fw-bold small ms-3 mb-0">Today's Live Class</h5>
                  </div>

                    
                  <h3 className="fw-bold">{teacherliveClassCountData?.todayLiveClasses}  </h3>
                 
                </Card>
              </motion.div>

              {/* Pending Bookings */}
              <motion.div
                className="col-md-3"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex align-items-center mb-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: 40,
                        height: 40,
                        backgroundColor: "#f9f3e6",
                      }}
                    >
                      <img
                        src="/icon/assessment.png"
                        alt=""
                        style={{ width: "20px" }}
                      />
                    </div>
                    <h5 className="fw-bold small ms-3 mb-0">Weekly Live Class</h5>
                  </div>

                  <h3 className="fw-bold">{teacherliveClassCountData?.weekLiveClasses} </h3>
                  
                </Card>
              </motion.div>

              {/* Total Revenue */}
              <motion.div
                className="col-md-3"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ scale: 1.02 }}
              >
                <Card
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex align-items-center mb-2">
                    <div
                      className="rounded-circle d-flex align-items-center justify-content-center"
                      style={{
                        width: 40,
                        height: 40,
                        backgroundColor: "#e1f0ed",
                      }}
                    >
                      <img
                        src="/icon/point.png"
                        alt=""
                        style={{ width: "20px" }}
                      />
                    </div>
                    <h5 className="fw-bold small ms-3 mb-0">Monthly Live Class</h5>
                  </div>

                  <h3 className="fw-bold">{teacherliveClassCountData?.monthLiveClasses}</h3>
                  
                </Card>
              </motion.div>
            </motion.div>
            {/* Top Cards */}

            {/* Syllabus graph and Teacher status */}
            
            {/* <div className="row g-3 mb-4">
              <motion.div
                className="col-xl-8 col-lg-6 col-md-6 col-12"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
              >
                <div
                  className="rounded-4 p-3"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="fw-bold mb-0">Syllabus</h6>
                    <Button variant="light" size="sm" className="border">
                      View all
                    </Button>
                  </div>

                  <div className="mt-3">
                    <Line
                      data={lineData}
                      options={{ plugins: { legend: { display: false } } }}
                      height={80}
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="col-xl-4 col-lg-6 col-md-6 col-12 mb-4"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <div
                  className="rounded-4 p-3 h-100"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <h6 className="fw-bold mb-0">Teacher Status</h6>
                    <Button variant="light" size="sm" className="border">
                      View all
                    </Button>
                  </div>

                  <div className="row mt-4 g-3 d-flex align-items-center ">
                    
                    <div className="col-12 col-sm-6">
                      <div className="lh-lg">
                        <div className="d-flex align-items-center mb-2">
                          <span
                            className="me-2 rounded-circle d-inline-block"
                            style={{
                              width: "12px",
                              height: "12px",
                              backgroundColor: "#554A9B",
                            }}
                          ></span>
                          <span className="fw-semibold text-secondary">
                            Active
                          </span>
                          <span className="ms-2 fw-bold text-dark">12</span>
                        </div>

                        <div className="d-flex align-items-center mb-2">
                          <span
                            className="me-2 rounded-circle d-inline-block"
                            style={{
                              width: "12px",
                              height: "12px",
                              backgroundColor: "#0CCFF7",
                            }}
                          ></span>
                          <span className="fw-semibold text-secondary">
                            Inactive
                          </span>
                          <span className="ms-2 fw-bold text-dark">3</span>
                        </div>

                        <div className="d-flex align-items-center">
                          <span
                            className="me-2 rounded-circle d-inline-block"
                            style={{
                              width: "12px",
                              height: "12px",
                              backgroundColor: "#006EDC",
                            }}
                          ></span>
                          <span className="fw-semibold text-secondary">
                            Live
                          </span>
                          <span className="ms-2 fw-bold text-dark">5</span>
                        </div>
                      </div>
                    </div>

                    <div className="col-12 col-sm-6 d-flex justify-content-center mt-4">
                      <div className="w-100" style={{ maxWidth: "350px" }}>
                        <Doughnut data={data} options={options} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div> */}
            
            {/* Upcoming Classes and User Deatils */}

            {/* <div className="row">
              <div className="col-xl-6 col-lg-6 col-md-6 col-12 mb-4">
                <Card
                  className="p-3 shadow-sm rounded-4 mb-4"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h6 className="fw-bold mb-0">Upcoming Classes</h6>
                    <div className="d-flex align-items-center gap-2">
                      <Dropdown>
                        <Dropdown.Toggle
                          variant="light"
                          size="sm"
                          className="border"
                        >
                          Today
                        </Dropdown.Toggle>
                      </Dropdown>
                      <Button variant="light" size="sm" className="border">
                        <i className="bi bi-funnel"></i> Filter
                      </Button>
                    </div>
                  </div>

                  <div
                    className="position-relative border-top pt-3"
                    style={{ overflowX: "auto" }}
                  >
                    <div
                      className="d-flex justify-content-between text-secondary small mb-3 px-1 fw-semibold"
                      style={{ fontSize: "13px" }}
                    >
                      {[
                        "08:00",
                        "09:00",
                        "10:00",
                        "11:00",
                        "12:00",
                        "13:00",
                        "14:00",
                        "15:00",
                        "16:00",
                        "17:00",
                        "18:00",
                        "19:00",
                        "20:00",
                      ].map((t, i) => (
                        <span key={i}>{t}</span>
                      ))}
                    </div>

                    <div
                      className="position-relative"
                      style={{ minHeight: "180px" }}
                    >
                      <motion.div
                        className="position-absolute text-white rounded-2 px-2 py-1 small"
                        style={{
                          background: "#55c8ff",
                          left: "5%",
                          top: "10px",
                          width: "220px",
                          fontSize: "13px",
                        }}
                        whileHover={{
                          scale: 1.05,
                          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <strong>08:00</strong> Lorem ipsum dolor sit amet,
                        consectetur a...
                      </motion.div>

                      <motion.div
                        className="position-absolute text-white rounded-2 px-2 py-1 small"
                        style={{
                          background: "#000",
                          left: "5%",
                          top: "70px",
                          width: "120px",
                          fontSize: "13px",
                        }}
                        whileHover={{
                          scale: 1.05,
                          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                      >
                        <strong>08:00</strong> Lorem Ipsum
                      </motion.div>

                      <motion.div
                        className="position-absolute text-white rounded-2 px-2 py-1 small"
                        style={{
                          background: "#38e0b4",
                          left: "22%",
                          top: "10px",
                          width: "120px",
                          fontSize: "13px",
                        }}
                        whileHover={{
                          scale: 1.05,
                          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                      >
                        <strong>12:00</strong> Lorem Ipsum
                      </motion.div>

                      <motion.div
                        className="position-absolute text-white rounded-2 px-2 py-1 small"
                        style={{
                          background: "#6d9bff",
                          left: "30%",
                          top: "70px",
                          width: "120px",
                          fontSize: "13px",
                        }}
                        whileHover={{
                          scale: 1.05,
                          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                      >
                        <strong>14:30</strong> Lorem Ipsum
                      </motion.div>

                      <motion.div
                        className="position-absolute text-white rounded-2 px-2 py-1 small"
                        style={{
                          background: "#000",
                          left: "46%",
                          top: "10px",
                          width: "200px",
                          fontSize: "13px",
                        }}
                        whileHover={{
                          scale: 1.05,
                          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9 }}
                      >
                        <strong>17:30</strong> Lorem ipsum dolor sit amet
                      </motion.div>

                      <motion.div
                        className="position-absolute text-white rounded-2 px-2 py-1 small"
                        style={{
                          background: "#55c8ff",
                          left: "60%",
                          top: "70px",
                          width: "200px",
                          fontSize: "13px",
                        }}
                        whileHover={{
                          scale: 1.05,
                          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                        }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                      >
                        <strong>08:00</strong> Lorem Ipsum sit amet, consectetur
                        adipiscing elit.
                      </motion.div>

                      <motion.div
                        className="position-absolute"
                        style={{
                          left: "40%",
                          top: 0,
                          bottom: 0,
                          width: "2px",
                          background: "#4a6cff",
                        }}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.8 }}
                      >
                        <span
                          className="position-absolute text-white small px-2 rounded"
                          style={{
                            background: "#4a6cff",
                            top: "-19px",
                            left: "-20px",
                            fontSize: "13px",
                          }}
                        >
                          14:00
                        </span>
                      </motion.div>
                    </div>
                  </div>
                </Card>
              </div>

              <div className="col-xl-6 col-lg-6 col-md-6 col-12 mb-4">
                
                <Card
                  className="p-3 shadow-sm rounded-4 mb-4"
                  style={{
                    backgroundColor: "#fafaff",
                    border: "2px solid #eaeaea",
                  }}
                >
                  <div className="d-flex justify-content-between">
                    
                    <motion.h6
                      className="fw-bold mb-3"
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6 }}
                    >
                      User Deatils
                    </motion.h6>
                    <Link style={{ color: '#070759' }} className="fw-semibold small">View More</Link>
                  </div>

                  <motion.div
                    className="table-responsive rounded-4 border"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                  >
                    <Table striped hover className="align-middle mb-0">
                      <thead className="">
                        <tr>
                          <th className="small fw-bold">
                            <div className="d-flex align-items-center gap-2">
                              <Form.Check type="checkbox" />
                              S.No
                            </div>
                          </th>
                          <th className="small fw-bold">Name</th>
                          <th className="small fw-bold">E-Mail ID</th>
                          <th className="small fw-bold">Roll</th>

                          <th className="small fw-bold">Is Active</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[1, 2, 3].map((num) => (
                          <motion.tr
                            key={num}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                          >
                            <td className="px-3 py-2 align-middle">
                              <div className="d-flex align-items-center gap-2">
                                <Form.Check type="checkbox" />
                                <span>{num}</span>
                              </div>
                            </td>
                            <td className="px-3 py-2">Alyssa Jaskolski</td>
                            <td className="px-3 py-2">
                              Alyssa.Jaskolski@yahoo.com
                            </td>
                            <td className="px-3 py-2">Teacher</td>

                            <td className="px-3 py-2">
                              <span
                                className="badge px-3 py-2 rounded-pill"
                                style={{
                                  backgroundColor: "#c8ffb9",
                                  color: "#065D11",
                                  fontSize: "12px",
                                }}
                              >
                                Yes
                              </span>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </Table>
                  </motion.div>
                </Card>
              </div>
            </div> */}

          </div>
        </div>
      </div>
      <style>{`
    .custom-pagination .page-item .page-link {
  border: none;
  border-radius: 8px;
  margin: 0 3px;
  padding: 8px 14px;
  background-color: #f1f8f3; /* light green bg */
  color: #1a1a3d; /* dark text */
  font-weight: 500;
}

.custom-pagination .page-item.active .page-link {
  background-color: #0a0a61; /* dark blue */
  color: #fff;
}

.custom-pagination .page-item.disabled .page-link {
  background-color: #f1f1f1; /* light grey */
  color: #aaa;
}

.custom-pagination .page-link:hover {
  background-color: #dff0e0; /* hover green */
  color: #000;
}

    `}</style>
    </div>
  );
}

export default Teacher_Dashboard;
