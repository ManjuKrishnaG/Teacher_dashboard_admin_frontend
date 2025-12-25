import React from "react";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import Navbar from "../../layouts/navbar.jsx";
import "../../assets/styles/dashboard.css";
import { Link } from "react-router-dom";
import { Line } from "react-chartjs-2";
import { ArrowLeft } from "lucide-react";

import { Card, Table, Form, Row, Col, Button } from "react-bootstrap";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Teacher_List = () => {
  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  const chartData = {
    labels: [
      "Jan 01",
      "Jan 02",
      "Jan 03",
      "Jan 04",
      "Jan 05",
      "Jan 06",
      "Jan 07",
      "Jan 08",
      "Jan 09",
    ],
    datasets: [
      {
        label: "Login Hours",
        data: [5, 2.5, 4, 7, 4.2, 6, 5.5, 4.1, 4.5],
        borderColor: "#1E40AF",
        backgroundColor: "rgba(30,64,175,0.1)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#1E40AF",
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, ticks: { stepSize: 2, color: "#6B7280" } },
      x: { ticks: { color: "#6B7280" } },
    },
  };

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid py-4 mt-3">
            {/* Header */}
            <div className="d-flex flex-wrap align-items-center justify-content-between mb-4">
              <h5 className="fw-semibold mb-0">
                <Link to="/academic-coordinator/login_activity_detail" className="text-dark">
                  <ArrowLeft  />
                </Link>{" "}
                Login Activity
              </h5>
            </div>

            {/* Profile Section */}
            <Row className="align-items-center text-center text-md-start g-3 mb-4">
              <Col xs={12} md={2}>
                <img
                  src="https://i.pravatar.cc/150?img=12"
                  alt="profile"
                  className="rounded-circle img-fluid"
                  width="100"
                  height="100"
                />
              </Col>
              <Col xs={12} md={12} lg={10}>
                <Row className="gy-2">
                  <Col xs={6} sm={4} md={4} lg={3} className="mb-2">
                    <small className="text-muted d-block mb-1">
                      Employee ID
                    </small>
                    <span className="fw-semibold small">52225</span>
                  </Col>
                  <Col xs={6} sm={4} md={4} lg={3} className="mb-2">
                    <small className="text-muted d-block mb-1">Name</small>
                    <span className="fw-semibold small">Mamie Kozey</span>
                  </Col>
                  <Col xs={12} sm={6} md={4} lg={3} className="mb-2">
                    <small className="text-muted d-block mb-1">E-mail ID</small>
                    <span className="fw-semibold small">
                      Mamie_Kozey54@gmail.com
                    </span>
                  </Col>
                  <Col xs={12} sm={6} md={4} lg={3} className="mb-2">
                    <small className="text-muted d-block mb-1">
                      Phone Number
                    </small>
                    <span className="fw-semibold small">
                      1-759-412-1574 x1812
                    </span>
                  </Col>
                  <Col xs={6} sm={4} md={4} lg={3} className="mb-2">
                    <small className="text-muted d-block mb-1">Standard</small>
                    <span className="fw-semibold small">7th, 9th</span>
                  </Col>

                  <Col xs={6} sm={4} md={4} lg={3} className="mb-2">
                    <small className="text-muted d-block mb-1">
                      Qualification
                    </small>
                    <span className="fw-semibold small">B.Ed</span>
                  </Col>
                  <Col xs={6} sm={4} md={4} lg={3} className="mb-2">
                    <small className="text-muted d-block mb-1">Subject</small>
                    <span className="fw-semibold small">English</span>
                  </Col>
                  <Col xs={6} sm={4} md={4} lg={3} className="mb-2">
                    <small className="text-muted d-block mb-1">Board</small>
                    <span className="fw-semibold small">CBSE</span>
                  </Col>
                  <Col xs={12} sm={6} md={4} lg={3} className="mb-2">
                    <small className="text-muted d-block mb-1">Language</small>
                    <span className="fw-semibold small">Tamil, English</span>
                  </Col>
                </Row>
              </Col>
            </Row>

            {/* Chart Section */}
            <Card className="p-3 mb-4 rounded-4 border-0 shadow-sm">
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <h6 className="fw-semibold mb-0">Login Status</h6>
                <div className="d-flex flex-wrap gap-2">
                  <Form.Select size="sm" className="w-auto">
                    <option>2025</option>
                    <option>2024</option>
                  </Form.Select>
                  <Form.Select size="sm" className="w-auto">
                    <option>January</option>
                    <option>February</option>
                  </Form.Select>
                </div>
              </div>
              <div style={{ height: "250px" }}>
                <Line data={chartData} options={chartOptions} />
              </div>
            </Card>

            {/* Login History Header */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
              <h6 className="fw-semibold mb-0">Login History</h6>
              <div className="d-flex flex-wrap gap-2">
                <Button variant="light" size="sm">
                  Today
                </Button>
                <Button variant="light" size="sm">
                  Week
                </Button>
                <Button variant="primary" size="sm">
                  Month
                </Button>
              </div>
            </div>

            {/* Table */}
            <div className="table-responsive rounded-4 border bg-white">
              <Table responsive hover className="mb-0 align-middle text-nowrap">
                <thead className="small bg-light fw-medium">
                  <tr>
                    <th>
                      <div className="d-flex align-items-center gap-2">
                        <Form.Check type="checkbox" />
                        S.No
                      </div>
                    </th>
                    <th>Date</th>
                    <th>Start Time</th>
                    <th>Ending Time</th>
                    <th>Total Hours</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="d-flex align-items-center gap-2 ps-1 text-secondary">
                        <Form.Check type="checkbox" />1
                      </div>
                    </td>
                    <td className="ps-3 text-secondary">17 Jan 2025</td>
                    <td className="ps-3 text-secondary">05:00:16 PM</td>
                    <td className="ps-3 text-secondary">06:05:16 PM</td>
                    <td className="ps-3 text-secondary">1 Hour 5 Minutes</td>
                  </tr>
                  <tr>
                    <td>
                      <div className="d-flex align-items-center gap-2 ps-1 text-secondary">
                        <Form.Check type="checkbox" />2
                      </div>
                    </td>
                    <td className="ps-3 text-secondary">17 Jan 2025</td>
                    <td className="ps-3 text-secondary">07:02:43 PM</td>
                    <td className="ps-3 text-secondary">09:05:43 PM</td>
                    <td className="ps-3 text-secondary">2 Hours 3 Minutes</td>
                  </tr>
                </tbody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="text-end mt-2 small text-muted">1 of 20</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teacher_List;
