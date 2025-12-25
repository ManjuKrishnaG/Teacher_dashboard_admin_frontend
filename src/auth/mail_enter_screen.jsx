import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Background from "../assets/images/auth_img/background_1.png";
import CRM from "../assets/images/auth_img/left_img.png";
import "../assets/styles/auth.css";
import { Link } from "react-router-dom";
import Logo from "../assets/images/logo/new_logo.png";
import ForgotPasswordFlow from "./forgot_modals";
import { Form, Button } from "react-bootstrap";
function Teacher_Email() {
  const [showPassword, setShowPassword] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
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
    // handle login here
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
          {/* Left Side Image */}
          <motion.div
            className="col-md-6 d-none d-md-block"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={CRM}
              alt="Doctor Login"
              className="img-fluid mt-3"
              style={{
                maxWidth: "85%",
                maxHeight: "600px",
                objectFit: "contain",
              }}
            />
          </motion.div>

          {/* Right Side Form */}
          <motion.div
            className="col-md-6"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="card px-5 py-4 shadow-lg auth-card"
              style={{ maxWidth: "500px", borderRadius: "10px" }}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1, transition: { delay: 0.2 } },
              }}
            >
              {" "}
              <div className="d-flex justify-content-center align-items-center">
                <div
                  className="p-4"
                  style={{
                
                    width: "100%",
                  }}
                >
                  {/* Logo */}
                  <div className="text-center mb-3">
                    <img
                      src="/images/logo/new_logo.png"
                      alt="Skillorea"
                      style={{ height: "60px" }}
                      className="mb-2"
                    />
                    <h5 className="fw-bold">Welcome back!</h5>
                  </div>

                  <p className="fw-semibold">Login</p>
                  <Form.Group className="mb-3">
                    <Form.Label className="small fw-semibold">
                      Mobile number <span className="text-danger">*</span>
                    </Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Enter Your Mobile Number"
                    />
                  </Form.Group>

                  <Link to="/otp">
                    <Button
                      variant="dark"
                      className="w-100 mb-3"
                      style={{ background: "#1A0738", borderRadius: "8px" }}
                    >
                      Get OTP
                    </Button>
                  </Link>

                  <div className="text-center small mb-3">
                    New to Skillorea?{" "}
                    <a
                      href="#"
                      className="fw-semibold"
                      style={{ color: "#143658" }}
                    >
                      Sign Up
                    </a>
                  </div>

                  <div className="text-center my-2">OR</div>

                  <Link to="/password-login">
                    <Button
                      variant="dark"
                      className="w-100"
                      style={{ background: "#1A0738", borderRadius: "8px" }}
                    >
                      Sign In with Password
                    </Button>
                  </Link>

                  <div className="d-flex justify-content-between small mt-4">
                    <a href="#" style={{ color: "#143658" }}>
                      Customer Support
                    </a>
                    <a href="#" style={{ color: "#143658" }}>
                      Terms of Service
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Teacher_Email;
