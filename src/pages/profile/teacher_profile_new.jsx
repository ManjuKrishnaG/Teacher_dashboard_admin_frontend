import React, { useEffect, useState, useRef } from "react";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import Navbar from "../../layouts/navbar.jsx";
import "../../assets/styles/dashboard.css";
import { Form } from "react-bootstrap";
import { BsCheckCircleFill, BsFillPatchCheckFill } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { Tab, Nav, Row, Col, Button, Modal } from "react-bootstrap";
import { FaEdit } from "react-icons/fa";
import { useAuth } from "../../hooks/authController.jsx";
import { useDispatch } from "react-redux";
import { sweetError, sweetSuccess } from "../../utils/sweetAlert.js";
import { useSelector } from "react-redux";
import { profile_update_thunk, reset_state } from "../../redux/slice/profileSlice.js";

const Teacher_Profile_New = () => {
  const [isToggled, setIsToggled] = useState(false); // ✅ define state first
  const { user, fetchUser } = useAuth();

  const toggleSidebar = () => setIsToggled((prev) => !prev); // ✅ now it's safe to use
  const [imageName, setImageName] = useState("");
  const [imageSrc, setImageSrc] = useState("");

  const handleViewClick = (src, name) => {
    setImageSrc(src);
    setImageName(name);
  };
  const [showUploadModal, setShowUploadModal] = useState(false);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("personal");
  // modal
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [showTooltip, setShowTooltip] = useState(false);

  const toggleTooltip = () => {
    setShowTooltip(!showTooltip);
  };

  // update profile pic function start
  const fileInputRef = useRef(null);

  const [previewImage, setPreviewImage] = useState(null);

  const [fileInputKey, setFileInputKey] = useState(Date.now());
  const [is_image_uploading, setIsImageUploading] = useState(false);

  const handleRemovePreview = () => {
    setPreviewImage(null);
    // Force input to reset by changing key
    setFileInputKey(Date.now());
    // Clear the file input manually
    if (fileInputRef.current) {
      fileInputRef.current.value = null;
    }
  };

  const [profileImage, set_profile_image] = useState(null);

  const { error, success } = useSelector((state) => state.profile);

  const dispatch = useDispatch();

  const handleFileChange = async (event) => {
    const file = event.target.files[0];

    if (file) {
      const allowedFileTypes = ["image/jpeg", "image/png", "image/jpg"];
      const maxFileSize = 2 * 1024 * 1024; // 2 MB

      if (!allowedFileTypes.includes(file.type)) {
        sweetError(
          "Invalid file type. Only JPEG, PNG, and JPG formats are allowed."
        );
        handleRemovePreview();
        return;
      }

      if (file.size > maxFileSize) {
        sweetError(
          "File size exceeds the 2MB limit. Please upload a smaller file."
        );
        handleRemovePreview();
        return;
      }

      // Create preview before API call
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target.result);
      };
      reader.readAsDataURL(file);
      set_profile_image(file); // Call the function to handle the API call

      //   setButtonText("Processing...");
      //   setButtonVisibility(true);
      //   setIsProcessing(true);
    }
  };

  const upload_profile_image = async () => {
    if (!previewImage) {
      sweetError("Please select an image to upload.");
      return;
    }
    setIsImageUploading(true);
    const formData = new FormData();
    formData.append("file", profileImage);
    formData.append("id", user?.id);
    await dispatch(profile_update_thunk(formData)).unwrap();
    // try {
    //   const response = await dispatch(
    //     profile_update_thunk(formData)
    //   ).unwrap();
    //   // console.log("Profile image upload response:", response);
    //   // if (response.statusCode === 201) {
    //   //   fetchUser(); // Refresh user data after successful update
    //   //   sweetSuccess("Profile picture updated successfully!");
    //   //   setShowUploadModal(false);
    //   //   handleRemovePreview(); // Clear preview after successful upload
    //   // } else {
    //   //   sweetError("Failed to update profile picture. Please try again.");
    //   //   // Reset preview on failure
    //   //   setPreviewImage(null);
    //   // }
    // } catch (error) {
    //   // console.error("Error updating profile picture:", error);
    //   sweetError("An error occurred while updating the profile picture.");
    //   // Reset preview on error
    //   setPreviewImage(null);
    // } finally {
    //   // setButtonText("Save changes");
    //   setIsImageUploading(false);
    // }
  };

  // helper function
  const formatDate = (dateString) => {
    if (!dateString) return "--";
    return new Date(dateString).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  useEffect(() => {
    if (success) {
      dispatch(reset_state());
      fetchUser(); // Refresh user data after successful update
      sweetSuccess();
      setShowUploadModal(false);
      handleRemovePreview(); // Clear preview after successful upload

      // setTimeout(() => {
      //   navigate("/live-class");
      // }, 1500);
    }
    if (error) {
      sweetError(error);
      dispatch(reset_state());
      setPreviewImage(null);

    }
  }, [success, error, navigate, dispatch]);

  // update profile pic function end
  return (
    <>
      <div className="dashboard">
        <Navbar toggleSidebar={toggleSidebar} />

        <div id="wrapper" className={isToggled ? "toggled" : ""}>
          <Std_Sidebar isToggled={isToggled} />
          <div id="page-content-wrapper">
            <div className="container-fluid py-4">
              <h5 className="fw-bold mb-3">My Profile</h5>
              <div
                className="p-4 rounded shadow-sm d-flex align-items-center"
                style={{
                  backgroundImage:
                    'url("/assets/images/banner/banner-image.png")',
                  height: "280px",
                  backgroundPosition: "center",
                }}
              >
                <div className="d-flex align-items-center">
                  <div className="position-relative d-inline-block">
                    <img
                      src={user?.profileImage || "https://i.pravatar.cc/100"}
                      className="rounded-circle"
                      style={{
                        width: "120px",
                        height: "120px",
                        objectFit: "cover",
                        border: "8px solid #fff",
                      }}
                      alt="Profile"
                    />
                    <button
                      className="btn btn-light position-absolute"
                      style={{
                        bottom: 0,
                        right: 0,
                        borderRadius: "50%",
                        padding: "6px 10px",
                        boxShadow: "0 0 5px rgba(0,0,0,0.1)",
                      }}
                      onClick={() => setShowUploadModal(true)}
                    >
                      <i className="fas fa-edit fs-6"></i>
                    </button>
                  </div>

                  <div className="ms-4">
                    <h4 className="mb-0 fw-bold">{user?.teacher_name || '--'}</h4>
                    <small>{user?.role || '--'}</small>
                  </div>
                </div>
              </div>
              {/* <Modal
                show={showUploadModal}
                onHide={() => setShowUploadModal(false)}
                centered
              >
                <Modal.Header closeButton>
                  <Modal.Title>Upload Image</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <input
                    type="file"
                    accept="image/*"
                    className="form-control"
                  />
                </Modal.Body>
                <Modal.Footer className="d-flex justify-content-center">
                  <Button
                    style={{
                      padding: "10px 0",
                      width: "120px",
                      backgroundColor: "white",
                      color: "#111",
                      border: "1px solid #d1d5db",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                    onClick={handleClose}
                  >
                    Cancel
                  </Button>
                  <Button
                    style={{
                      padding: "10px 0",
                      width: "120px",
                      backgroundColor: "#06103B",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    Upload
                  </Button>
                </Modal.Footer>
              </Modal> */}
              <Modal
                show={showUploadModal}
                onHide={() => setShowUploadModal(false)}
                centered
              >
                <Modal.Header closeButton>
                  <Modal.Title>Upload Image</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                  <input
                    key={fileInputKey}
                    type="file"
                    id="fileInput"
                    ref={fileInputRef}
                    accept="image/jpeg, image/png, image/jpg"
                    className="form-control"
                    onChange={handleFileChange}
                  />
                  {/* Preview + Remove Button */}
                  {previewImage && (
                    <div className="mt-3 text-center">
                      <img
                        src={previewImage}
                        alt="Preview"
                        style={{
                          maxWidth: "200px",
                          borderRadius: "8px",
                          objectFit: "cover",
                        }}
                      />
                      <br />
                      <button
                        type="button"
                        className="btn btn-sm btn-danger mt-2"
                        onClick={handleRemovePreview}
                        disabled={is_image_uploading}
                      >
                        Remove Image
                      </button>
                    </div>
                  )}
                </Modal.Body>
                <Modal.Footer className="d-flex justify-content-center">
                  <Button
                    style={{
                      padding: "10px 0",
                      width: "120px",
                      backgroundColor: "white",
                      color: "#111",
                      border: "1px solid #d1d5db",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                    onClick={handleClose}
                    disabled={is_image_uploading}
                  >
                    Cancel
                  </Button>
                  <Button
                    style={{
                      padding: "10px 0",
                      //   width: "120px",
                      backgroundColor: "#06103B",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      fontSize: "14px",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                    onClick={upload_profile_image}
                    disabled={is_image_uploading}
                  >
                    {is_image_uploading ? "Processing Please wait..." : "Upload"}
                  </Button>
                </Modal.Footer>
              </Modal>
              {/* Tabs */}
              <Tab.Container
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k)}
              >
                <Row>
                  <Col xl={8}>
                    <Tab.Content className="pt-4">
                      {/* PERSONAL INFO */}
                      <Tab.Pane eventKey="personal">
                        <div className="d-flex align-items-center mb-3">
                          <strong className="me-2">Personal Information</strong>
                          {/* <FaEdit className="text-muted" /> */}
                        </div>

                        <div className="row g-3">
  {[
    "Gender",
    "Department",
    "Email",
    "Mobile Number",
    "Date of Birth",
    "Date of Joining",
    "Medium",
    "Address",
  ].map((label, idx) => {
    const fieldMap = {
      Gender: user?.gender || "--",
      Department: user?.department || "--",
      Email: user?.teacher_email || "--",
      "Mobile Number": user?.teacher_mobile ? user.teacher_mobile : "--",
      "Date of Birth": formatDate(user?.dateOfBirth) || "--",
      "Date of Joining": formatDate(user?.dateOfJoining) || "--",
      Medium: user?.medium || "--",
      Address: user?.address || "--",
    };

    const value = fieldMap[label] || "";

    return (
      <div className="col-md-6" key={idx}>
        <label
          className="form-label small fw-semibold"
          style={{ color: "#939393" }}
        >
          {label}
        </label>

        {/* ✅ Special handling for Mobile Number */}
        {label === "Mobile Number" ? (
          <div className="input-group">
            {/* Flag + prefix */}
            <span
              className="input-group-text bg-white align-items-center"
              style={{
                fontSize: "1rem",
                borderTopLeftRadius: "6px",
                borderBottomLeftRadius: "6px",
              }}
            >
              <img
                src="/assets/images/flag.png"
                className="me-1"
                style={{ width: "15px" }}
                alt="flag"
              />
              +91
            </span>

            {/* Mobile input */}
            <input
              type="text"
              className="form-control fw-medium small border-end-0"
              style={{ color: "#939393" }}
              value={value}
              readOnly
            />

            {/* Verified badge */}
            <span className="input-group-text bg-white border-0">
              <BsFillPatchCheckFill color="#28a745" size={18} />
            </span>
          </div>
        ) : label === "Email" ? (
          /* ✅ Email with verified icon */
          <div className="input-group">
            <input
              type="text"
              className="form-control fw-medium small border-end-0"
              style={{ color: "#939393" }}
              value={value}
              readOnly
            />
            <span className="input-group-text bg-white border-0">
              <BsFillPatchCheckFill color="#28a745" size={18} />
            </span>
          </div>
        ) : (
          /* Default fields */
          <input
            type="text"
            className="form-control fw-medium small rounded-2"
            style={{ color: "#939393", padding: "7px 8px" }}
            value={value}
            readOnly
          />
        )}
      </div>
    );
  })}
</div>

                      </Tab.Pane>
                      {/* PERSONAL INFO */}

                      <div className="d-flex align-items-center mb-3 mt-4">
                        <strong className="me-2">Subject Handled</strong>
                        {/* <FaEdit className="text-muted" /> */}
                      </div>

                      <div className="row g-3">
                        {/* {[
                          "Qualification",
                          "Subjects",
                          "Boards",
                          "Languages",
                        ].map((label, idx) => (
                          <div className="col-md-6" key={idx}>
                            <label
                              className="form-label small fw-semibold"
                              style={{ color: "#939393" }}
                            >
                              {label}
                            </label>
                            <input
                              type="text"
                              className="form-control fw-medium small"
                              style={{ color: "#939393" }}
                              value="Lorem Ipsum"
                              readOnly
                            />
                          </div>
                        ))} */}
                        {user?.subjectHandled?.map((handled) => (
                          <div key={handled._id} className="mb-4">
                            {/* Grade Name */}
                            <h5 className="fw-bold text-primary">{handled.grade.grade_name}</h5>

                            {/* Subjects */}
                            <div className="row">
                              {handled.subject.map((subj) => (
                                <div className="col-md-6 mb-2" key={subj._id}>
                                  {/* <label
            className="form-label small fw-semibold"
            style={{ color: "#939393" }}
          >
            Subject
          </label> */}
                                  <input
                                    type="text"
                                    className="form-control fw-medium small"
                                    style={{ color: "#939393" }}
                                    value={subj.title}
                                    readOnly
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}


                      </div>
                    </Tab.Content>
                  </Col>
                </Row>
              </Tab.Container>

              {/* === INTERNAL CSS === */}
              <style>{`


        .profile-img {
          position: relative;
        }
      `}</style>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Teacher_Profile_New;
