
import React, { useState } from "react";
import "../assets/styles/dashboard.css";
import { useAuth } from "../hooks/authController";
import { useSelector } from "react-redux";


const Navbar = ({ toggleSidebar, rewardPoint }) => {
    const [isClicked, setIsClicked] = useState(false);
    const [showLogoutModal, setShowLogoutModal] = useState(false);
    const { logoutLoading } = useSelector((state) => state.auth)
    const { logout, user } = useAuth()
    const openLogoutModal = (e) => {
        e.preventDefault();
        setShowLogoutModal(true);
    };

    const closeLogoutModal = () => {
        setShowLogoutModal(false);
    };

    const confirmLogout = async() => {
       
      await logout()
      
    // setShowLogoutModal(false);
    };



    return (
        <>
            <nav className="navbar navbar-expand-lg p-0">
                <div className="container-fluid p-0">
                    {/* Sidebar Toggle Button (Tablet & Mobile Only) */}
                   

                    <div className="navbar-header fixed-brand img-bg d-flex justify-content-between align-items-center">
                        <a className="navbar-brand" href="#">
                            <img src="/logo/new_logo_white.png" alt="Dashboard Logo" width="180" />
                        </a>
                         <button onClick={toggleSidebar} className="btn btn-outline-primary me-3 d-lg-none">
                        <i className="fa-solid fa-bars"></i>
                    </button>
                    </div>
                    {/* <span className="ms-3 fw-semibold small">
                        <span data-translate>Hello!</span> {user?.name}
                        <i className="fa-solid fa-hand ms-1 text-warning fs-5"></i>
                    </span> */}

                    <div className="collapse navbar-collapse" id="navbarText">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0"></ul>
                        <ul className="navbar-nav mx-xl-5 mx-lg-1 mb-2 mb-lg-0">
                            <span className="navbar-text d-flex align-items-center py-0">
                                <div className="dropdown">
                                    <button className="d-flex align-items-center dropdown-css" type="button" data-bs-toggle="dropdown">
                                        <img src={user?.profileImage || "https://www.shutterstock.com/image-photo/head-shot-portrait-smiling-pretty-600nw-2188811619.jpg"} alt="Profile" className="img-fluid profile-logo me-2" />
                                    </button>
                                    <ul className="dropdown-menu border-0 px-2 shadow">
                                        <li><a className="dropdown-item py-2 fs-6 text-start" href="/teacher/profile"><span data-translate>My Profile</span></a></li>
                                        <li><a className="dropdown-item py-2 fs-6 text-start" href="#" onClick={openLogoutModal}><span data-translate>Logout</span></a></li>
                                    </ul>
                                </div>
                            </span>
                        </ul>
                    </div>
                </div>
            </nav>

            {/* Logout Confirmation Modal */}
            {showLogoutModal && (
                // <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
                //     <div className="modal-dialog modal-dialog-centered">
                //         <div className="modal-content">
                //             <div className="modal-header">
                //                 <h5 className="modal-title">Confirm Logout</h5>
                //                 <button type="button" className="btn-close" onClick={closeLogoutModal}></button>
                //             </div>
                //             <div className="modal-body text-center">
                //                 <img src="icon/logout.png" alt="" className="img-fluid my-2" style={{width:"40px"}}/>
                //                 <p className="mb-0">Are you sure you want to logout?</p>
                //             </div>
                //             <div className="modal-footer d-flex justify-content-center pt-3">
                //                 <button
                //                     type="button"
                //                     onClick={closeLogoutModal}
                //                     style={{
                //                         padding: '10px 0',
                //                         width: '120px',
                //                         backgroundColor: 'white',
                //                         color: '#111',
                //                         border: '1px solid #d1d5db',
                //                         borderRadius: '4px',
                //                         fontSize: '14px',
                //                         fontWeight: '500',
                //                         cursor: 'pointer'
                //                     }}
                //                 >
                //                     Cancel
                //                 </button>
                //                 <button
                //                     type="submit"
                //                     onClick={confirmLogout}
                //                     style={{
                //                         padding: '10px 0',
                //                         width: '120px',
                //                         backgroundColor: '#CF1020',
                //                         color: 'white',
                //                         border: 'none',
                //                         borderRadius: '4px',
                //                         fontSize: '14px',
                //                         fontWeight: '500',
                //                         cursor: 'pointer'
                //                     }}
                //                     disabled={logoutLoading}
                //                 >
                //                   {logoutLoading ? "Logging Out..." : "Yes, Logout" } 
                //                 </button>
                //             </div>
                //         </div>
                //     </div>
                // </div>
                 <div
        className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}
        id="logoutModal"
        tabIndex="-1"
        aria-labelledby="logoutModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="border-0 px-4 pt-4">
              <div className="text-center mb-1">
                {/* <i className="fa-solid fa-power-off text-danger fs-3" style={{backgroundColor:'transparent'}}></i> */}
                <img src="/assets/images/logout_design/logout_modal.png" alt="" />
              </div>
              <div>
                {/* <h5
                  className="modal-title text-center w-100"
                  id="logoutModalLabel"
                >
                  <span data-translate>
                    Confirm Logout
                  </span>
                </h5> */}
              </div>
              {/* <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button> */}
            </div>
            <div className="modal-body text-center small">
              <p>
                <span>You are leaving! Are you sure?</span>
              </p>
              <p className="mb-2">
                <span data-translate>
                  Click “<span style={{ color: "#170645" }}>Confirm </span>” to
                  Sign out
                </span>
              </p>
            </div>
            <div className="modal-footer border-0 d-flex justify-content-around">
              <button
                type="button"
                onClick={closeLogoutModal}            
                className="btn btn-light border-0 px-5"
              >
                <span>cancel</span>
              </button>
              {/* Button for logout */}
              <button
                className="btn"
                style={{ backgroundColor: "#170645", color: "#fff" }}
                onClick={confirmLogout}
                disabled={logoutLoading}
              >
                <span>
                   {logoutLoading ? "Logging Out..." : "Yes, Logout" } 
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
            )}
        </>
    );
};

export default Navbar;