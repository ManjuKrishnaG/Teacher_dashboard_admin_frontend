import React, { useState, useEffect } from "react";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import Navbar from "../../layouts/navbar.jsx";
import "../../assets/styles/dashboard.css";
import { motion } from "framer-motion";
import { Table, Form, Spinner } from "react-bootstrap";
import { toast } from "react-toastify";
import { teacher_cordinator_syllabus_activity } from "../../apiServices/apiConfig.js";
import Pagination from "../../components/Pagination.jsx";

const Syllabus_Activity = () => {
  const [isToggled, setIsToggled] = useState(false);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    limit: 10,
    totalPages: 1,
    totalActivities: 0
  });

  const toggleSidebar = () => setIsToggled((prev) => !prev);

  // Fetch activities
  const fetchActivities = async (page = 1) => {
    try {
      setLoading(true);
      const response = await teacher_cordinator_syllabus_activity({
        currentPage: page,
        limit: 10
      });

      if (response?.success) {
        setActivities(response.data || []);
        setPagination(response.pagination || {});
      } else {
        toast.error(response?.message || "Failed to fetch activities");
      }
    } catch (error) {
      console.error("Error fetching activities:", error);
      toast.error("An error occurred while fetching activities");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchActivities(currentPage);
  }, [currentPage]);

  // Handle page change
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > pagination.totalPages) return;
    setCurrentPage(newPage);
    fetchActivities(newPage);
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container py-4 mt-3">
            <div className="container-fluid py-3">
              {/* Title */}
              <motion.h5
                className="fw-bold mb-3"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                Syllabus Activity
              </motion.h5>

              {/* Table */}
              <motion.div
                className="table-responsive rounded-4 border mt-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                {loading ? (
                  <div className="text-center py-5">
                    <Spinner animation="border" variant="primary" />
                    <p className="mt-3 text-muted">Loading activities...</p>
                  </div>
                ) : activities.length === 0 ? (
                  <div className="text-center py-5">
                    <p className="text-muted">No activities found</p>
                  </div>
                ) : (
                  <Table hover className="align-middle mb-0">
                    <thead className="bg-light">
                      <tr>
                        <th className="small fw-bold">
                          <div className="d-flex align-items-center gap-2">
                            <span>S.No</span>
                          </div>
                        </th>
                        <th>Date</th>
                        <th>Name</th>
                        <th>Activity Name</th>
                        <th>Title</th>
                      </tr>
                    </thead>
                    <tbody>
                      {activities.map((activity, index) => {
                        const serialNumber = (currentPage - 1) * pagination.limit + index + 1;
                        return (
                          <tr key={activity.id || index}>
                            <td className="px-3 py-2 align-middle">
                              <div className="d-flex align-items-center gap-2">
                                <span>{serialNumber}</span>
                              </div>
                            </td>
                            <td className="px-3 py-2">{activity.date || '-'}</td>
                            <td className="px-3 py-2">{activity.teacherName || '-'}</td>
                            <td className="px-3 py-2">{activity.activityName || '-'}</td>
                            <td className="px-3 py-2">
                              {activity.title}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                )}
              </motion.div>

              {/* Pagination */}
              {!loading && activities.length > 0 && pagination.totalPages > 1 && (
                <motion.div
                  className="d-flex justify-content-end align-items-center mt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <ul className="pagination pagination-sm">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={pagination.totalPages}
                      setCurrentPage={setCurrentPage}
                    />
                  </ul>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .table > :not(caption) > * > * {
          padding: 0.75rem 1rem;
        }
      `}</style>
    </div>
  );
};

export default Syllabus_Activity;