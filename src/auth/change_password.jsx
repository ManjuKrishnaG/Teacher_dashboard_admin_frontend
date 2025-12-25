import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Background from "../assets/images/auth_img/background_1.png";
import CRM from "../assets/images/auth_img/left_img.png";
import "../assets/styles/auth.css";
import { Link } from "react-router-dom";

function Change_Password_Screen() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2 },
    }),
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // handle password change logic here
  };
  const MotionLink = motion(Link);
  return (
    <div
      className="d-flex align-items-center min-vh-100 w-100"
      style={{
        backgroundImage: `url(${Background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        overflowX: "hidden",
      }}
    >
      <div className="container">
        <div className="row justify-content-center align-items-center">
          <motion.div
            className="col-md-5"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="card px-5 py-4 shadow-lg auth-card"
              style={{ borderRadius: "10px" }}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1, transition: { delay: 0.2 } },
              }}
            >
              <motion.div
                className="text-center mb-3"
                variants={fadeIn}
                custom={1}
              >
                <img
                  src="/logo/logo.png"
                  alt="Skillorea"
                  className="img-fluid"
                  style={{ maxWidth: "150px" }}
                />
              </motion.div>

              <motion.h5
                className="text-start small"
                style={{ color: "#143658" }}
                variants={fadeIn}
                custom={2}
              >
                Change Password
              </motion.h5>

              {/* Email Address */}
              <motion.div
                className="mb-3 auth-form"
                variants={fadeIn}
                custom={3}
              >
                <label
                  className="form-label small"
                  style={{ color: "#143658" }}
                >
                  E-mail Address
                </label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter E-Mail Address"
                  autoComplete="email"
                  required
                />
              </motion.div>

              {/* New Password */}
              <motion.div
                className="mb-3 auth-form"
                variants={fadeIn}
                custom={5}
              >
                <label
                  className="form-label small"
                  style={{ color: "#143658" }}
                >
                  New Password
                </label>
                <div className="input-group">
                  <input
                    type={showNewPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    required
                  />
                  <span
                    className="input-group-text bg-white"
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
              </motion.div>

              {/* Confirm New Password */}
              <motion.div
                className="mb-3 auth-form"
                variants={fadeIn}
                custom={6}
              >
                <label
                  className="form-label small"
                  style={{ color: "#143658" }}
                >
                  Confirm New Password
                </label>
                <div className="input-group">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    required
                  />
                  <span
                    className="input-group-text bg-white"
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
              </motion.div>

            

              <MotionLink
                to="/teacher-dashboard"
                className="btn btn-custom w-100 mt-4 auth-btn"
                variants={fadeIn}
                custom={7}
              >
                Change Password
              </MotionLink>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Change_Password_Screen;
