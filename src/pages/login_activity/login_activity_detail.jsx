import React from "react";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import Navbar from "../../layouts/navbar.jsx";
import "../../assets/styles/dashboard.css";
import { motion } from "framer-motion";
import { CiSearch } from "react-icons/ci";
import { Link } from "react-router-dom";

const Login_Activity_Detail = () => {
  const [isToggled, setIsToggled] = React.useState(false);
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  const teachers = [
    {
      name: "VIOLET EMARD",
      degree: "B.Ed",
      subjects: "Tamil, Maths, Social",
      img: "https://randomuser.me/api/portraits/women/11.jpg",
    },
    {
      name: "NORA RATH",
      degree: "B.Ed",
      subjects: "Tamil, Maths, Social",
      img: "https://randomuser.me/api/portraits/women/65.jpg",
    },
    {
      name: "LYNN WOLFF",
      degree: "B.Ed",
      subjects: "Tamil, Maths, Social",
      img: "https://randomuser.me/api/portraits/women/22.jpg",
    },
    {
      name: "LEE ROBEL",
      degree: "B.Ed",
      subjects: "Tamil, Maths, Social",
      img: "https://randomuser.me/api/portraits/men/33.jpg",
    },
    {
      name: "LOLA DENESIK",
      degree: "B.Ed",
      subjects: "Tamil, Maths, Social",
      img: "https://randomuser.me/api/portraits/women/40.jpg",
    },
    {
      name: "EDUARDO NITZSCHE",
      degree: "B.Ed",
      subjects: "Tamil, Maths, Social",
      img: "https://randomuser.me/api/portraits/men/56.jpg",
    },
    {
      name: "ALEXANDRA MEDHURST",
      degree: "B.Ed",
      subjects: "Tamil, Maths, Social",
      img: "https://randomuser.me/api/portraits/women/30.jpg",
    },
    {
      name: "PERRY KONOPLESKI",
      degree: "B.Ed",
      subjects: "Tamil, Maths, Social",
      img: "https://randomuser.me/api/portraits/men/20.jpg",
    },
    {
      name: "PHYLIS O’KON",
      degree: "B.Ed",
      subjects: "Tamil, Maths, Social",
      img: "https://randomuser.me/api/portraits/women/27.jpg",
    },
  ];
  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid py-4 mt-3">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="text-dark fw-semibold mb-0">CBSE Teachers List</h5>
              <div className="position-relative d-inline-block">
                <input
                  type="text"
                  className="form-control form-control-sm ps-3 pe-5 "
                  placeholder="Search"
                  style={{ borderRadius: "20px", width: "210px" }}
                />
                <CiSearch
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#6c757d",
                    fontSize: "18px",
                  }}
                />
              </div>
            </div>

            <div className="row g-3">
              {teachers.map((teacher, idx) => (
                <div key={idx} className="col-md-4 col-lg-3">
                  <Link to="/academic-coordinator/teacher_list" className="text-decoration-none">
                    <div
                      className="d-flex align-items-center p-3 rounded-4"
                      style={{ backgroundColor: "#f2f3ff" }}
                    >
                      <img
                        src={teacher.img}
                        alt={teacher.name}
                        className="rounded-circle me-3"
                        width="55"
                        height="55"
                        style={{ objectFit: "cover" }}
                      />
                      <div>
                        <h6
                          className="fw-semibold mb-0"
                          style={{ color: "#070759" }}
                        >
                          {teacher.name}
                        </h6>
                        <small
                          className="d-block my-2"
                          style={{ color: "#939393" }}
                        >
                          {teacher.degree}
                        </small>
                        <small style={{ color: "#323232" }}>
                          {teacher.subjects}
                        </small>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login_Activity_Detail;
