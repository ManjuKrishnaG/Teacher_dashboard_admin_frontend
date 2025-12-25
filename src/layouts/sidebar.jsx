import React, { useState, useEffect } from "react";
// import "../styles/dashboard.css";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useAuth } from "../hooks/authController";

const Sidebar = ({ isToggled }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { user, renderedMenuItemsWebView, renderMenuItemsForTab } = useAuth();
  const [currentPath, setCurrentPath] = useState("");
  const [trail_periods_days, setTrail_periods_days] = useState("");
  const [activeSubmenus, setActiveSubmenus] = useState({
    student: false,
    academy: false,
    tuition: false,
    skills: false,
    career: false,
    games: false,
  });


  useEffect(() => {
    if (user?.id) {
      dispatch(trail_periods({ studentId: user.id })); 
    }
  }, [dispatch, user?.id]);


  useEffect(() => {
    const path = location.pathname;

    // Dynamically set active submenus based on the path
    setActiveSubmenus({
      student:
        path.startsWith("/student") ||
        path.startsWith("/academy") ||
        path.startsWith("/tuition"),
      academy: path.startsWith("/academy"),
      tuition: path.startsWith("/tuition"),
      skills: path.startsWith("/skills"),
      career: path.startsWith("/career") || path.startsWith("/skills"),
      Oncall:
        path.startsWith("/Oncall") ||
        path.startsWith("/doctor-on-call") ||
        path.startsWith("/counsellor-on-call"),
      wellness:
        path.startsWith("/wellness_sports") ||
        path.startsWith("/wellness/yoga"),
      recentActivity: path === "/student/recent-activity", // Set active only for Recent Activity
    });
  }, [location.pathname]);

  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, []);

  const isActive = (path) => currentPath.startsWith(path);

  // Toggle submenus on click
  const toggleSubmenu = (submenu) => {
    setActiveSubmenus((prevState) => {
      const newState = { ...prevState };

      // Close all other submenus except the parent submenu
      Object.keys(newState).forEach((key) => {
        if (key !== submenu && !isParentSubmenu(key, submenu)) {
          newState[key] = false;
        }
      });

      // Toggle the clicked submenu
      newState[submenu] = !prevState[submenu];
      return newState;
    });
  };

  // Helper function to check if a submenu is a parent of another submenu
  const isParentSubmenu = (parent, child) => {
    const parentChildRelationships = {
      student: ["academy", "tuition", "skills"],
      career: ["skills"],
    };

    return parentChildRelationships[parent]?.includes(child);
  };

  const [studentName, setStudentName] = useState("--");
  const [rewardPoints, setRewardPoints] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 90,
    hours: 0,
    minutes: 0,
  });

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem("testAttempts"));
    if (savedData && savedData.highestScore) {
      setRewardPoints(savedData.highestScore);
    } else {
      setRewardPoints(0); // Default to 0 if no data exists
    }
  }, []);

  useEffect(() => {
    // Retrieve student name from local storage
    const name = localStorage.getItem("student_name");
    if (name) {
      setStudentName(name);
    }

    // Retrieve or set the target date
    const savedTargetDate = localStorage.getItem("subscriptionTargetDate");
    let targetDate;

    if (savedTargetDate) {
      // Use the stored target date
      targetDate = new Date(savedTargetDate);
    } else {
      // Calculate a new target date and store it
      targetDate = new Date();
      targetDate.setDate(targetDate.getDate() + 90); // 7 days from now
      localStorage.setItem("subscriptionTargetDate", targetDate.toISOString());
    }

    const updateTimeLeft = () => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

      setTimeLeft({ days, hours, minutes });
    };

    const interval = setInterval(updateTimeLeft, 1000); // Update every second

    updateTimeLeft(); // Initial call to set the time immediately

    return () => clearInterval(interval); // Cleanup on component unmount
  }, []);

  // const isActive = (path) => location.pathname === path;

  return (
    <>
      <div id="sidebar-wrapper">

        {/* Dynamic menu for web */}
      
          {renderedMenuItemsWebView}

        {/* Dynamic menu for web ends */}
        

       
      </div>




    {/* Render tab responsive here after styling changed */}
      {renderMenuItemsForTab}
      <style>{`
      .custom-scroll-section {
          max-height: 100vh;
          overflow-y: auto;
          padding-right: 10px;
          scrollbar-width: none; 
        }

        .custom-scroll-section::-webkit-scrollbar {
          // width: 0px;
          background: transparent; /* Hide scrollbar */
        }
      `}</style>
    </>
  );
};

export default Sidebar;
