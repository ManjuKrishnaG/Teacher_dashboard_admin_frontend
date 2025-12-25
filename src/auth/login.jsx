import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Background from "../assets/images/auth_img/background_1.png";
import CRM from "../assets/images/auth_img/left_img.png";
import "../assets/styles/auth.css";
import { Link } from "react-router-dom";
import Logo from "../assets/images/logo/new_logo.png";
import ForgotPasswordFlow from "./forgot_modals";
import { useNavigate } from "react-router-dom";
import Change_Password_Screen from "./change_password";
import { useAuth } from "../hooks/authController";
import { useFormik } from "formik";
import { login_validation_Schema, temp_confirm_validation_Schema } from "../utils/validationSchema";
import { confirm_temp_login, login } from "../redux/slice/authSlice";
import { useDispatch, useSelector } from "react-redux";

import { sweetError, sweetLoading, sweetSuccess } from "../utils/sweetAlert";
import Swal from "sweetalert2";

function Teacher_Login() {
   const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [isChangePassword, setIsChangePassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [session, setSession] = useState("")
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2 },
    }),
  };



  const { setUser } = useAuth()
  const dispatch = useDispatch()

  const { loginLoading, loginData, loginError } = useSelector((state) => state.auth)

const formik = useFormik({
  initialValues: {
    email: '',
    password: ''
  },
  validationSchema: login_validation_Schema,
  onSubmit: async (values) => {
    try {
      sweetLoading("Logging In...")
      const response = await dispatch(login(values))
      if (login.fulfilled.match(response)) {
        const { statusCode, message, userDetails, isTemp, Session } = response?.payload;
        Swal.close();
        if (isTemp) {
          setIsChangePassword(true)
          setSession(Session)
          return
        }

        sweetSuccess("Login Success", message) // Use the message from response
        setTimeout(() => {
          setUser(userDetails)
        }, 2000);
      }
      else if (login.rejected.match(response)) {
        Swal.close();
        sweetError("Login failed", response.payload?.message)
      }
    } catch (error) {
      Swal.close();
      sweetError("Login failed", "Something went wrong")
    }
  }
})

  const tempConfirmLogin = useFormik({
    initialValues: {
      email: formik.values.email,
      password: "",
      confirmPassword: "",
      session: session
    },
    validationSchema: temp_confirm_validation_Schema,
    onSubmit: async (values) => {
      try {
        sweetLoading("Logging In...")
        const response = await dispatch(confirm_temp_login(values))
        console.log("response,", response)
        if (confirm_temp_login.fulfilled.match(response)) {
          const { userDetails } = response?.payload;

          Swal.close()
          sweetSuccess("Login Success", "Teacher logged in successfully!")
          setTimeout(() => {
            setUser(userDetails)
          }, 2000)
        } else if (confirm_temp_login.rejected.match(response)) {
          Swal.close()
          sweetError("Login Failed", response.payload?.message || "Login Failed")
        }
      } catch (error) {
        Swal.close();
        sweetError("Login failed", "Something went wrong")
      }
    }
  })

  useEffect(() => {
    if (formik.values.email) {
      tempConfirmLogin.setFieldValue("email", formik.values.email);
    }
  }, [formik.values.email]);

  useEffect(() => {
    if (session) {
      tempConfirmLogin.setFieldValue("session", session);
    }
  }, [session]);
  
  return (
    <>

     {isChangePassword ? (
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
            
            <form onSubmit={tempConfirmLogin.handleSubmit}>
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
                  value={formik.values.email}
                  readOnly
                />
              </motion.div>

              {/* New Password */}
              <motion.div
                className="mb-3 auth-form"
                variants={fadeIn}
                custom={4}
              >
                <label
                  className="form-label small"
                  style={{ color: "#143658" }}
                >
                  New Password
                </label>
                <div className="input-group">
                  <input
                    name="password"
                    type={showNewPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Enter new password"
                    autoComplete="new-password"
                    value={tempConfirmLogin.values.password}
                    onChange={tempConfirmLogin.handleChange}
                    onBlur={tempConfirmLogin.handleBlur}
                  />
                  <span
                    className="input-group-text bg-white"
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowNewPassword(!showNewPassword)}
                  >
                    {showNewPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {tempConfirmLogin.touched.password && tempConfirmLogin.errors.password && (
                  <div className="invalid-feedback-error">{tempConfirmLogin.errors.password}</div>
                )}
              </motion.div>

              {/* Confirm New Password */}
              <motion.div
                className="mb-3 auth-form"
                variants={fadeIn}
                custom={5}
              >
                <label
                  className="form-label small"
                  style={{ color: "#143658" }}
                >
                  Confirm New Password
                </label>
                <div className="input-group">
                  <input
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Confirm new password"
                    autoComplete="new-password"
                    value={tempConfirmLogin.values.confirmPassword}
                    onChange={tempConfirmLogin.handleChange}
                    onBlur={tempConfirmLogin.handleBlur}
                  />
                  <span
                    className="input-group-text bg-white"
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {tempConfirmLogin.touched.confirmPassword && tempConfirmLogin.errors.confirmPassword && (
                  <div className="invalid-feedback-error">{tempConfirmLogin.errors.confirmPassword}</div>
                )}
              </motion.div>

              <motion.button
                className="btn btn-custom w-100 mt-4 auth-btn"
                variants={fadeIn}
                custom={6}
                type="submit"
              >
                Change Password
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </div>
  </div>
) : (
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

            <form onSubmit={formik.handleSubmit}>
              {/* Email Input */}
              <motion.div
                className="mb-3 auth-form"
                variants={fadeIn}
                custom={2}
              >
                <label
                  className="form-label small"
                  style={{ color: "#143658" }}
                >
                  E-mail address <span className="text-danger">*</span>
                </label>
                <input
                  type="email"
                  className={`form-control ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''}`}
                  placeholder="Enter E-Mail Address"
                  autoComplete="email"
                  {...formik.getFieldProps("email")}
                />
                {formik.touched.email && formik.errors.email && (
                  <div className="invalid-feedback-error">
                    {formik.errors.email}
                  </div>
                )}
              </motion.div>

              {/* Password Input with toggle */}
              <motion.div
                className="mb-3 auth-form"
                variants={fadeIn}
                custom={3}
              >
                <label
                  className="form-label small"
                  style={{ color: "#143658" }}
                >
                  Password <span className="text-danger">*</span>
                </label>
                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    className="form-control"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    {...formik.getFieldProps('password')}
                    onBlur={formik.handleBlur}
                  />
                  <span
                    className="input-group-text bg-white"
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {formik.touched.password && formik.errors.password && (
                  <div className="invalid-feedback-error">
                    {formik.errors.password}
                  </div>
                )}
              </motion.div>

              <motion.button
                className="btn btn-custom w-100 mt-4 auth-btn"
                variants={fadeIn}
                custom={4}
                type="submit"
              >
                {loginLoading ? "Loading..." : "Login"}
              </motion.button>
            </form>

             <motion.div
              className="text-center mt-4 d-flex justify-content-between align-items-center"
              variants={fadeIn}
              custom={5}
            >
              <a
                href="#"
                className="small fw-semibold"
                style={{ color: "#143658" }}
                onClick={(e) => {
                  e.preventDefault();
                  setShowForgot(true);
                }}
              >
                Forgot Password
              </a>

              <ForgotPasswordFlow
                open={showForgot}
                onClose={() => setShowForgot(false)}
              />
            </motion.div> 

             <motion.div
              className="d-flex align-items-center my-4"
              variants={fadeIn}
              custom={6}
            >
              <div className="flex-grow-1 border-top"></div>
              <span className="mx-2 text-muted small">OR</span>
              <div className="flex-grow-1 border-top"></div>
            </motion.div>

            <motion.button
              onClick={() => navigate("/mail")}
              className="btn btn-custom w-100 auth-btn"
              variants={fadeIn}
              custom={7}
            >
              Login with OTP
            </motion.button> 
          </motion.div>
        </motion.div>
      </div>
    </div>
  </div>
)}







    </>

  );
}

export default Teacher_Login;
