import React, { useState } from "react";
import { Modal, Button, Form, Spinner } from "react-bootstrap";
import { forgot_password_otp_api, forgot_password_otp_verify_api } from "../apiServices/apiConfig";
import { toastError, toastSuccess } from "../utils/toastUtils";


function ForgotPasswordFlow({ open, onClose }) {
  const [showPassword, setShowPassword] = useState(false);
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setEmail("");
    setOtp("");
    setPassword("");
    setConfirmPassword("");
    onClose();
  };

  const handleCloseOtpModal = () => {
    setShowOtpModal(false);
    setOtp("");
    setPassword("");
    setConfirmPassword("");
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    handleClose();
  };

  // Step 1: Send OTP to email
const handleSendOtp = async () => {
  if (!email) {
    toastError("Please enter your email address");
    return;
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    toastError("Please enter a valid email address");
    return;
  }

  setLoading(true);
  try {
    const response = await forgot_password_otp_api({ "teacher_email": email });
    console.log("OTP API Response:", response);
    
    if (response.statusCode === 200) {
      toastSuccess(response.message || "OTP sent successfully to your email");
      onClose(); // Close first modal
      setShowOtpModal(true); // Open second modal
    } else {
      toastError(response.error || response.message || "Failed to send OTP. Please try again.");
    }
  } catch (err) {
    console.log("Full error object:", err);
    console.log("Error response:", err.response);
    console.log("Error response data:", err.response?.data);
    
    // Check for Axios error structure
    if (err.response && err.response.data) {
      const errorData = err.response.data;
      toastError(errorData.error || errorData.message || "An error occurred. Please try again.");
    } else if (err.error) {
      toastError(err.error);
    } else if (err.message) {
      toastError(err.message);
    } else {
      toastError("An error occurred. Please try again.");
    }
  } finally {
    setLoading(false);
  }
};

  // Step 2: Verify OTP and reset password
  const handleResetPassword = async () => {
  if (!otp) {
    toastError("Please enter the OTP");
    return;
  }

  if (!password) {
    toastError("Please enter a new password");
    return;
  }

  if (password.length < 6) {
    toastError("Password must be at least 6 characters long");
    return;
  }

  if (password !== confirmPassword) {
    toastError("Passwords do not match");
    return;
  }

  setLoading(true);
  try {
    const response = await forgot_password_otp_verify_api({
      email: email,
      otp,
      newPassword: password,
      confirmPassword: confirmPassword
    });
    console.log("OTP Verify API Response:", response);

    if (response.statusCode === 200) {
      toastSuccess(response.message || "Password reset successfully");
      setShowOtpModal(false); 
      setShowSuccessModal(true); 
    } else {
      toastError(response.error || response.message || "Failed to reset password. Please try again.");
    }
  } catch (err) {
    // Handle network errors or thrown exceptions
    console.log("Error during password reset:", err);
    
    // Check if error response exists in the error object
    if (err.response) {
      // API returned an error response
      toastError(err.response.error || err.response.message || "An error occurred. Please try again.");
    } else if (err.error) {
      toastError(err.error);
    } else if (err.message) {
      toastError(err.message);
    } else {
      toastError("An error occurred. Please try again.");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <>
      {/* Step 1: Email Input Modal */}
      <Modal show={open} onHide={handleClose} centered>
        <Modal.Body>
          <div className="p-3">
            <h5 className="fw-bold mb-3">Reset your Password</h5>
            <p className="small">
              Please enter your registered E-mail address and we'll send you
              reset password link to you.
            </p>

            <Form.Control
              type="email"
              placeholder="Enter E-Mail Address"
              className="my-4"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              onKeyPress={(e) => e.key === 'Enter' && handleSendOtp()}
            />
            
            <Button
              className="w-100 btn-custom"
              onClick={handleSendOtp}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                    className="me-2"
                  />
                  Sending...
                </>
              ) : (
                "Send Mail"
              )}
            </Button>
          </div>
          <div className="text-center mb-3">
            <Button variant="link" onClick={handleClose} disabled={loading}>
              Back to Login
            </Button>
          </div>
        </Modal.Body>
      </Modal>

      {/* Step 2: OTP and Password Input Modal */}
     <Modal show={showOtpModal} onHide={handleCloseOtpModal} centered>
  <Modal.Body>
    <div className="p-3">
      <h5 className="fw-bold">Create a New Password</h5>
      <p className="small text-muted">
        Set a secure password to protect your account
      </p>

      <Form.Control
        type="text"
        placeholder="Enter OTP"
        className="mb-2"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        disabled={loading}
      />
      
      {/* Password field with toggle */}
      <div className="position-relative mb-2">
        <Form.Control
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
          style={{ paddingRight: '40px' }}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          disabled={loading}
          style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            padding: '0',
            display: 'flex',
            alignItems: 'center',
            color: '#6c757d'
          }}
        >
          {showPassword ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
              <line x1="1" y1="1" x2="23" y2="23"></line>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          )}
        </button>
      </div>

      {/* Confirm Password field with toggle */}
      <div className="position-relative mb-3">
        <Form.Control
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          disabled={loading}
          onKeyPress={(e) => e.key === 'Enter' && handleResetPassword()}
          style={{ paddingRight: '40px' }}
        />
        <button
          type="button"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          disabled={loading}
          style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            padding: '0',
            display: 'flex',
            alignItems: 'center',
            color: '#6c757d'
          }}
        >
          {showConfirmPassword ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
              <line x1="1" y1="1" x2="23" y2="23"></line>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          )}
        </button>
      </div>
      
      <Button
        className="w-100 btn-custom"
        onClick={handleResetPassword}
        disabled={loading}
      >
        {loading ? (
          <>
            <Spinner
              as="span"
              animation="border"
              size="sm"
              role="status"
              aria-hidden="true"
              className="me-2"
            />
            Resetting...
          </>
        ) : (
          "Reset Password"
        )}
      </Button>
    </div>
  </Modal.Body>
</Modal>

      {/* Step 3: Success Modal */}
      <Modal show={showSuccessModal} onHide={handleCloseSuccessModal} centered>
        <Modal.Body>
          <div className="text-center p-3">
            <img
              src="/icon/Success.gif"
              alt="success"
              width="70"
            />
            <h5 className="mt-3 fw-bold">Password Successfully created!</h5>
            <p className="small text-muted">
              You can now log in to your account with your password!
            </p>
            <Button
              className="w-100 mt-3 btn-custom"
              onClick={handleCloseSuccessModal}
            >
              Back to Login
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ForgotPasswordFlow;