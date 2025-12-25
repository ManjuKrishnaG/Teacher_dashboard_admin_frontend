import React, { useState } from "react";
import Navbar from "./layouts/navbar";
import Std_Sidebar from "./layouts/sidebar";
import { useNavigate } from "react-router-dom";

const NotFoundPage = () => {
  const [isToggled, setIsToggled] = useState(false);

  const toggleSidebar = () => {
    setIsToggled((prev) => !prev);
  };

  const navigate = useNavigate()

  return (
    <div className="dashboard">
      <Navbar
        toggleSidebar={toggleSidebar}
        user={{ name: "Guest" }}
        rewardPoint={0}
        handleLogout={() => {}}
      />
      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid p-4 d-flex flex-column justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
            <div className="text-center">
              {/* Animated 404 graphic */}
              <div className="position-relative mb-4" style={{ height: "200px" }}>
                <div className="position-absolute top-0 start-50 translate-middle-x">
                  <div 
                    className="rounded-circle bg-danger d-flex justify-content-center align-items-center shadow-lg"
                    style={{
                      width: "180px",
                      height: "180px",
                      animation: "pulse 2s infinite"
                    }}
                  >
                    <h1 className="display-3 text-white fw-bold mb-0">404</h1>
                  </div>
                  <div 
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{
                      background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%)",
                      borderRadius: "50%",
                      animation: "ripple 3s infinite"
                    }}
                  ></div>
                </div>
              </div>

              <h1 className="display-4 fw-bold text-gradient mb-3">Page Not Found</h1>
              <p className="lead text-muted mb-4">
                Oops! The page you're looking for doesn't exist or has been moved.
              </p>
              
              <div className="d-flex gap-3 justify-content-center">
                <button 
                  className="btn btn-primary px-4 py-2 rounded-pill fw-medium shadow-sm"
                  onClick={() => navigate(-1)}
                >
                  <i className="bi bi-arrow-left me-2"></i>Go Back
                </button>
                <button 
                  className="btn btn-outline-primary px-4 py-2 rounded-pill fw-medium"
                  onClick={() =>navigate('/dashboard')}
                >
                  <i className="bi bi-house-door me-2"></i>Return Home
                </button>
              </div>
              
              {/* Optional decorative elements */}
              <div className="mt-5">
                <div className="d-flex justify-content-center gap-4 opacity-50">
                  <i className="bi bi-binoculars-fill fs-1 text-primary"></i>
                  <i className="bi bi-compass-fill fs-1 text-warning"></i>
                  <i className="bi bi-map-fill fs-1 text-success"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }
        @keyframes ripple {
          0% { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        .text-gradient {
          background: linear-gradient(45deg, #dc3545, #fd7e14);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
      `}</style>
    </div>
  );
};

export default NotFoundPage;