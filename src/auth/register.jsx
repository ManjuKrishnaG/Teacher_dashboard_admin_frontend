import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import Background from "../assets/images/auth_img/background_1.png";
import CRM from "../assets/images/auth_img/left_img.png";
import "../assets/styles/auth.css";

function Teacher_Register() {
    const [showPassword, setShowPassword] = useState(false);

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

    };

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
                            className="card px-5 py-5 shadow-lg auth-card"
                            style={{
                                maxWidth: "500px",
                                borderRadius: "10px",
                                backgroundColor: "#dfd6f5",
                            }}
                            initial="hidden"
                            animate="visible"
                            variants={{
                                hidden: { opacity: 0, scale: 0.9 },
                                visible: {
                                    opacity: 1,
                                    scale: 1,
                                    transition: { delay: 0.2 },
                                },
                            }}
                        >
                            <motion.div className="text-center mb-3" variants={fadeIn} custom={1}>
                                <img
                                    src="/logo/logo.png"
                                    alt="Skillorea"
                                    className="img-fluid"
                                    style={{ maxWidth: "150px" }}
                                />
                            </motion.div>
                            <motion.h5 className="text-start fs-5 fw-bold" style={{ color: "#143658" }} variants={fadeIn} custom={2}>
                                Register
                            </motion.h5>

                            <form noValidate>
                                {/* Name */}
                                <motion.div className="mb-3 auth-form" variants={fadeIn} custom={3}>
                                    <label className="form-label small fw-semibold" style={{ color: "#143658" }}>
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Name"
                                    />
                                </motion.div>

                                {/* Email */}
                                <motion.div className="mb-3 auth-form" variants={fadeIn} custom={4}>
                                    <label className="form-label small fw-semibold" style={{ color: "#143658" }}>
                                        E-mail address
                                    </label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="Enter Email Address"
                                    />
                                </motion.div>

                                {/* Mobile Number */}
                                <motion.div className="mb-3 auth-form" variants={fadeIn} custom={5}>
                                    <label className="form-label small fw-semibold" style={{ color: "#143658" }}>
                                        Mobile number
                                    </label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        placeholder="Enter Mobile number"
                                    />
                                </motion.div>

                                {/* Password */}
                                <motion.div className="mb-3 auth-form" variants={fadeIn} custom={6}>
                                    <label className="form-label small fw-semibold" style={{ color: "#143658" }}>
                                        Password
                                    </label>
                                    <div className="input-group">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            className="form-control"
                                            placeholder="Enter Password"
                                        />
                                        <span
                                            className="input-group-text bg-white"
                                            style={{ cursor: "pointer" }}
                                            onClick={() => setShowPassword(!showPassword)}
                                        >
                                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                                        </span>
                                    </div>
                                </motion.div>

                                {/* Register Button */}


                                {/* Remember Me & Sign In */}
                                <motion.div
                                    className="d-flex justify-content-between align-items-center mt-3 small"
                                    variants={fadeIn}
                                    custom={7}
                                >
                                    {/* <div className="form-check">
                                        <input type="checkbox" className="form-check-input" id="rememberMe" />
                                        <label className="form-check-label" htmlFor="rememberMe" style={{ color: "#1C0140" }}>
                                            Remember Me
                                        </label>
                                    </div> */}
                                    <div>
                                        Existing Logger?{" "}
                                        <a
                                            href="/login"
                                            className="fw-bold text-decoration-none"
                                            style={{ color: "#1C0140" }}
                                        >
                                            Sign In
                                        </a>
                                    </div>
                                    <motion.button
                                        type="submit"
                                        className="btn mt-4"
                                        style={{
                                            padding: '10px 20px',
                                            backgroundColor: '#06103B',
                                            color: 'white',
                                            border: 'none',
                                            borderRadius: '4px',
                                            fontSize: '14px',
                                            fontWeight: '500',
                                            cursor: 'pointer'
                                        }}
                                        variants={fadeIn}
                                        custom={8}
                                    >
                                        <a href="/" className="text-decoration-none text-white" >Register</a>
                                    </motion.button>
                                </motion.div>
                            </form>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default Teacher_Register;
