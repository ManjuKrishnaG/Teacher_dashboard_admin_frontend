import React, { useEffect, useRef, useState } from "react";
import Navbar from "../../layouts/navbar.jsx";
import Std_Sidebar from "../../layouts/sidebar.jsx";
import "../../assets/styles/dashboard.css";
import { OverlayTrigger, Popover, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { Calendar } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getMeetings, joinMeeting } from "../../redux/slice/liveClassSlice.js";
import { toastError, toastSuccess } from "../../utils/toastUtils.js";
import liveClassFrame1 from "../../../src/assets/images/icons/liveClassFrame-1.svg";
import liveClassFrame2 from "../../../src/assets/images/icons/liveClassFrame-2.svg";
import liveClassFrame3 from "../../../src/assets/images/icons/liveClassFrame-3.svg";
import liveClassFrame4 from "../../../src/assets/images/icons/liveClassFrame-4.svg";
import liveClassFrame5 from "../../../src/assets/images/icons/liveClassFrame-5.svg";
import BoxLoader from "../../components/loader/BoxLoader.jsx";
const Live_Class = () => {
  const [isToggled, setIsToggled] = useState(false);
  const [activeTab, setActiveTab] = useState("All Scheduled");
  const [view, setView] = useState("Week");
  const [events, setEvents] = useState({});

  const navigate = useNavigate();
  const dispatch = useDispatch();

  
  const randomColorCodes = [
    {
      frame: liveClassFrame1,
      colorCode: "#FED7AA",
    },
    {
      frame: liveClassFrame2,
      colorCode: "#BFDBFE",
    },
    {
      frame: liveClassFrame3,
      colorCode: "#A5F3FC",
    },
    {
      frame: liveClassFrame4,
      colorCode: "#BBF7D0",
    },
    {
      frame: liveClassFrame5,
      colorCode: "#DDD6FE",
    },
  ];

  const { meetings, joinMeetingLoading,loading } = useSelector((state) => state.liveClass);
  console.log("joi",loading)

  // Constants
  const tabs = [];
  const views = ["Today", "Week", "Month"];
  const times = ["19:00", "20:00"];
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // Utils
  const toggleSidebar = () => setIsToggled((prev) => !prev);

  const getTodayFormatted = () => {
    const todayDate = new Date();
    const day = String(todayDate.getDate()).padStart(2, "0");
    const month = String(todayDate.getMonth() + 1).padStart(2, "0");
    const year = todayDate.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const formattedDate = getTodayFormatted();

  const getDaysBasedOnView = () => {
  const dayNames = [
    "Sunday",
    "Monday", 
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  if (view === "Today") {
    const now = new Date();
    const dayName = dayNames[now.getDay()];
    const dayNumber = now.getDate();
    return [`${dayName} ${dayNumber}`];
  } else if (view === "Week") {
    const days = [];
    const now = new Date();

    // Find Monday of the current week
    const day = now.getDay(); // 0=Sunday, 1=Monday, ...
    const diff = day === 0 ? -6 : 1 - day; // if Sunday, go back 6 days, else go back to Monday
    const monday = new Date(now);
    monday.setDate(now.getDate() + diff);

    // Collect Monday → Saturday (6 days instead of 7)
    for (let i = 0; i < 6; i++) {
      const currentDate = new Date(monday);
      currentDate.setDate(monday.getDate() + i);

      const dayName = dayNames[currentDate.getDay()];
      const dayNumber = currentDate.getDate();

      days.push(`${dayName} ${dayNumber}`);
    }

    return days;
  } else if (view === "Month") {
    const days = [];
    const now = new Date();

    // Start from Sunday of the current week
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - startOfWeek.getDay());

    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(startOfWeek);
      currentDate.setDate(startOfWeek.getDate() + i);

      const dayName = dayNames[currentDate.getDay()];
      const dayNumber = currentDate.getDate();

      days.push(`${dayName} ${dayNumber}`);
    }

    return days;
  }

  return [];
};

  const days = getDaysBasedOnView();

  // Event handlers
  const handleEmptyCellClick = () => {
    navigate("/live-class-calender/schedule");
  };

  const handleJoinClassFuture = async (meetingData) => {
    const registerAttendance = await dispatch(joinMeeting({ meetingId: meetingData.meetingId }));
    if (joinMeeting.fulfilled.match(registerAttendance)) {
      toastSuccess(registerAttendance.payload?.message || "Successfully registered attendance");
      dispatch(getMeetings());
    } else if (joinMeeting.rejected.match(registerAttendance)) {
      toastError(registerAttendance.payload || "Failed to join class");
    }
  };

  const handleJoinClassToday = async (meetingData) => {
    if (!meetingData.isMeetingCompleted) {
      window.open(meetingData.startUrl, '_blank');
      return;
    }
  };

  const getButtonConfig = (meetingData) => {
    const isToday = meetingData?.dateString === formattedDate;
    const isPast = meetingData?.dateString < formattedDate;
    const isCompleted = meetingData?.isMeetingCompleted;
    const isFull = meetingData?.currentJoinedCount >= meetingData?.maxParticipants;
    const isJoined = meetingData?.isUserJoined;

    if (isToday) {
      return {
        text: joinMeetingLoading ? "Loading..." : isCompleted ? "Meeting Completed" : "Join Class",
        disabled: joinMeetingLoading || isCompleted,
        onClick: () => handleJoinClassToday(meetingData),
        style: {}
      };
    }

    return {
      text: joinMeetingLoading ? "Loading..." 
        : isCompleted ? "Meeting Completed"
        : isPast ? "Meeting Link Expired"
        : "Upcoming Class",
      disabled: true,
      onClick: null,
      style: {
        backgroundColor: isCompleted ? "#9E9E9E" : isPast ? "#FF5722" : "#007BFF",
        color: "#fff",
        cursor: "not-allowed",
        opacity: 0.7,
      }
    };
  };

  
  // Styles
const styles = {
  header: {
    fontWeight: "bold",
    marginBottom: "20px",
  },
  tableContainer: {
    overflowX: "auto",
  },
  table: {
    width: "100%",
  },
  th: {
    padding: "15px",
    textAlign: "center",
    whiteSpace: "nowrap",
    // backgroundColor: "#FFFFFF", // Remove this to match student dashboard
  },
  td: {
    padding: "15px 8px", // Change from 20px 8px to 15px 8px
    verticalAlign: "top",
    minWidth: "140px",
    textAlign: "center",
  },
  eventBox1: {
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
    textAlign: "center",
    cursor: "pointer",
    minWidth: "28px",
    minHeight: "28px",
    display: "flex",
    alignItems: "center",
    justifyContent: "between",
    fontWeight: "600",
    color: "#000",
  },
  eventBox: {
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
    textAlign: "center",
    cursor: "pointer",
    minWidth: "28px",
    minHeight: "28px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "600",
    color: "#000",
  },
  popoverContent: {
    padding: "10px",
    maxWidth: "350px",
  },
  joinButton: {
    marginTop: "10px",
    width: "100%",
  },
};

 const apiCalled = useRef(false);

useEffect(() => {
  if (!apiCalled.current) {
    dispatch(getMeetings());
    apiCalled.current = true;
  }
}, [dispatch]);

const colorCacheRef = useRef({});

  
useEffect(() => {
  if (meetings && meetings.length > 0) {
    const eventData = {};

    meetings.forEach((meeting) => {
      // Reuse cached color if exists
      if (!colorCacheRef.current[meeting.meetingId]) {
        const randomIndex = Math.floor(Math.random() * randomColorCodes.length);
        colorCacheRef.current[meeting.meetingId] = randomColorCodes[randomIndex];
      }

      const randomColorData = colorCacheRef.current[meeting.meetingId];
      const backgroundFrame = randomColorData.frame;
      const bgColor = randomColorData.colorCode;

      const meetingDate = new Date(meeting.ISODateString);
      const dayNames = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      const dayName = dayNames[meetingDate.getDay()];
      const dayNumber = meetingDate.getDate();
      const dayKey = `${dayName} ${dayNumber}`;

      if (!eventData[dayKey]) eventData[dayKey] = [];

      eventData[dayKey].push({
        time: meeting.startTime,
        title: meeting.subject,
        color: bgColor,
        meetingData: meeting,
        frame: backgroundFrame,
      });
    });

    setEvents(eventData);
  }
}, [meetings]);


  // Render helpers
  const renderPopoverContent = (event) => (
    <div style={styles.popoverContent}>
      <h6 className="mb-3 fw-bold">
        {event.meetingData?.subject || event.title}
      </h6>
      
      {[
        { label: "Date", value: event.meetingData?.dateString || "N/A" },
        { label: "Time", value: event.time },
        { label: "Chapter", value: event.meetingData?.chapter || "N/A" },
        { label: "Grade", value: event.meetingData?.grade || "N/A" },
        { 
          label: "Participants", 
          value: `${event.meetingData?.currentJoinedCount} / ${event.meetingData?.maxParticipants || "N/A"}` 
        }
      ].map(({ label, value }) => (
        <div key={label} className="row mb-2">
          <div className="col-4 fw-semibold small">{label}</div>
          <div className="col-1">:</div>
          <div className="col-6 fw-semibold small">{value}</div>
        </div>
      ))}

      {(() => {
        const buttonConfig = getButtonConfig(event.meetingData);
        return (
          <Button
            style={{ ...styles.joinButton, ...buttonConfig.style }}
            className="btn-custom"
            size="sm"
            onClick={buttonConfig.onClick}
            disabled={buttonConfig.disabled}
          >
            {buttonConfig.text}
          </Button>
        );
      })()}
    </div>
  );

 const renderEventBox = (event, index, hasMultipleEvents, dayEvents) => {
  const isSingleEvent = dayEvents.length === 1;

  const popover = (
    <Popover id={`popover-${index}`}>
      {renderPopoverContent(event)}
    </Popover>
  );

  // For single events - elaborate card style
  if (isSingleEvent) {
    return (
      <OverlayTrigger
        key={index}
        trigger={["click"]}
        placement="right"
        overlay={popover}
        rootClose
      >
        <div
          style={{
            backgroundColor: event.color,
            padding: "8px 12px",
            borderRadius: "8px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            minWidth: "220px",
            maxWidth: "100%",
            boxShadow: "inset 0 0 0 2px rgba(0, 0, 0, 0.1)",
            transition: "box-shadow 0.3s ease, transform 0.3s ease",
          }}
          className="eventBox"
        >
          {/* Letter Box - Match student dashboard styling */}
          <div
            className="relative p-1 rounded d-flex align-items-center"
            style={{
              width: "60px",
              height: "60px",
            }}
          >
            <div
              style={{
                border: "2px solid #ACC5E4",
                padding: "8px 15px",
                borderRadius: "5px",
              }}
            >
              <span
                className="absolute inset-0 d-flex align-items-center justify-content-evenly fw-bold text-dark"
                style={{
                  fontSize: "15px",
                }}
              >
                {view === "Month"
                  ? event.title.substring(0, 2)
                  : event.title.substring(0, 1)}
              </span>
            </div>
          </div>

          {/* Event Details */}
          <div>
            <div className="fw-semibold">
              {event.title}
            </div>
            <div className="fw-light">
              {event.meetingData?.startTime} – {event.meetingData?.endTime}
            </div>
          </div>
        </div>
      </OverlayTrigger>
    );
  }

  // For multiple events - compact box style
  const boxStyle = {
    ...styles.eventBox,
    backgroundColor: event.color,
    padding: hasMultipleEvents
      ? view === "Month"
        ? "4px 6px"
        : "7px 7px"
      : view === "Month"
      ? "8px 10px"
      : "12px 16px",
    borderRadius: "6px",
    fontSize: hasMultipleEvents
      ? view === "Month"
        ? "10px"
        : "11px"
      : view === "Month"
      ? "12px"
      : "14px",
    minWidth: isSingleEvent ? "80px" : "28px",
    minHeight: isSingleEvent ? "36px" : "28px",
    width: isSingleEvent ? "100%" : "auto",
    maxWidth: hasMultipleEvents ? "60px" : "100%",
  };

  return (
    <OverlayTrigger
      key={index}
      trigger={["click"]}
      placement="right"
      overlay={popover}
      rootClose
    >
      <div style={boxStyle} className="eventBox">
        <div
          style={{
            border: "2px solid #ACC5E4",
            padding: "5px 10px",
            borderRadius: "5px",
          }}
        >
          <span style={{ fontWeight: "bold" }}>
            {view === "Month"
              ? event.title.substring(0, 2)
              : event.title.substring(0, 1)}
          </span>
        </div>
      </div>
    </OverlayTrigger>
  );
};

  const renderMonthView = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDayOfMonth.getDate();
    const startingDayOfWeek = firstDayOfMonth.getDay();
    
    const cells = [];
    
    // Empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      cells.push(
        <div key={`empty-${i}`} style={{
          minHeight: '80px',
          backgroundColor: '#f9f9f9',
          border: '1px solid #eee'
        }}></div>
      );
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const currentDate = new Date(currentYear, currentMonth, day);
      const dayName = dayNames[currentDate.getDay()];
      const dayKey = `${dayName} ${day}`;
      const dayAllEvents = events[dayKey] || [];
      
      cells.push(
        <div key={day} style={{
          minHeight: '80px',
          backgroundColor: '#fff',
          padding: '4px',
          position: 'relative',
          cursor: dayAllEvents.length === 0 ? 'pointer' : 'default'
        }}>
          <div style={{ 
            fontWeight: 'bold', 
            fontSize: '14px', 
            marginBottom: '4px',
            color: day === now.getDate() && currentMonth === now.getMonth() ? '#007bff' : '#000'
          }}>
            {day}
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            {dayAllEvents.map((event, index) => {
              const popover = (
                <Popover id={`popover-month-${day}-${index}`}>
                  {renderPopoverContent(event)}
                </Popover>
              );

              return (
                <OverlayTrigger
                  key={index}
                  trigger={["click"]}
                  placement="right"
                  overlay={popover}
                  rootClose
                >
                  <div style={{
                    backgroundColor: event.color,
                    padding: '2px 4px',
                    borderRadius: '3px',
                    fontSize: '10px',
                    cursor: 'pointer',
                    textAlign: 'center',
                    fontWeight: '600',
                    color: '#000',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {event.time} {event.title.substring(0, 3)}
                  </div>
                </OverlayTrigger>
              );
            })}
          </div>
        </div>
      );
    }
    
    return (
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(7, 1fr)', 
        gap: '1px', 
        border: '1px solid #ccc', 
        borderRadius: '8px', 
        overflow: 'hidden',
        backgroundColor: '#ccc'
      }}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((dayName) => (
          <div key={dayName} style={{
            padding: '10px',
            backgroundColor: '#f3f3f3',
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: '12px'
          }}>
            {dayName}
          </div>
        ))}
        {cells}
      </div>
    );
  };

  const renderTableView = () => (
  <table style={styles.table} className="table-rounded">
    <thead>
      <tr className="small">
        <th style={styles.th} className="small fw-bold">IST</th>
        {days.map((day) => {
          // Get current date in Kolkata timezone
          const now = new Date();

          const currentDay = now.toLocaleDateString("en-IN", {
            weekday: "long",
            timeZone: "Asia/Kolkata",
          });

          const currentDate = now.toLocaleDateString("en-IN", {
            day: "numeric",
            timeZone: "Asia/Kolkata",
          });

          const currentMonth = now.toLocaleDateString("en-IN", {
            month: "numeric",
            timeZone: "Asia/Kolkata",
          });

          const currentYear = now.toLocaleDateString("en-IN", {
            year: "numeric",
            timeZone: "Asia/Kolkata",
          });

          const [dayName, dayNumber] = day.split(" ");

          const isToday =
            dayName === currentDay &&
            parseInt(dayNumber) === parseInt(currentDate);

          return (
            <th
              key={day}
              className={`small fw-bold ${
                isToday
                  ? "today-highlight today-highlight-border"
                  : ""
              }`}
              style={{
                ...styles.th,
                backgroundColor: isToday
                  ? "#ffefc6"
                  : "#f3f3f3",
              }}
            >
              {day}
            </th>
          );
        })}
      </tr>
    </thead>
    <tbody>
      {times.map((time) => (
        <tr key={time}>
          <td style={styles.td}>{time}</td>
          {days.map((day) => {
            const now = new Date();

            const currentDay = now.toLocaleDateString("en-IN", {
              weekday: "long",
              timeZone: "Asia/Kolkata",
            });

            const currentDate = now.toLocaleDateString("en-IN", {
              day: "numeric",
              timeZone: "Asia/Kolkata",
            });

            const [dayName, dayNumber] = day.split(" ");

            const isToday =
              dayName === currentDay &&
              parseInt(dayNumber) === parseInt(currentDate);

            const dayEvents = events[day]?.filter((e) => {
              const [slotHour] = time.split(":").map(Number);
              const [eventHour] = e.time.split(":").map(Number);
              
              const currentSlotIndex = times.indexOf(time);
              const nextSlotHour = currentSlotIndex < times.length - 1 
                ? parseInt(times[currentSlotIndex + 1].split(":")[0])
                : 24;
              
              return eventHour >= slotHour && eventHour < nextSlotHour;
            });

            const isEmpty = !dayEvents || dayEvents.length === 0;
            const hasMultipleEvents = dayEvents && dayEvents.length > 1;

            return (
              <td
                key={day + time}
                style={{
                  ...styles.td,
                  minWidth: view === "Month" ? "100px" : "140px",
                  fontSize: view === "Month" ? "11px" : "12px"
                }}
                className={`${isEmpty ? "empty-cell" : ""} ${
                  isToday && view === "Week"
                    ? "today-highlight"
                    : ""
                } `}
                onClick={isEmpty ? handleEmptyCellClick : undefined}
              >
                <div style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "4px",
                  alignItems: "center",
                  flexWrap: "wrap",
                }}>
                  {dayEvents?.map((event, index) => 
                    renderEventBox(event, index, hasMultipleEvents, dayEvents)
                  )}
                </div>
              </td>
            );
          })}
        </tr>
      ))}
    </tbody>
  </table>
);

  return (
    <div className="dashboard">
      <Navbar toggleSidebar={toggleSidebar} />

      <div id="wrapper" className={isToggled ? "toggled" : ""}>
        <Std_Sidebar isToggled={isToggled} />
        <div id="page-content-wrapper">
          <div className="container-fluid mt-5 mt-md-4 mb-0 mb-md-5">
            <div className="d-flex justify-content-between align-items-center">
              {/* Left Tabs */}
              <div className="d-flex gap-4">
                {tabs.map((tab) => (
                  <span
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      fontSize: "14px",
                      cursor: "pointer",
                      fontWeight: activeTab === tab ? "bold" : "normal",
                      color: activeTab === tab ? "#000" : "#6c757d",
                    }}
                  >
                    {tab}
                  </span>
                ))}
              </div>

              {/* Right View Buttons */}
              {/* Right View Buttons */}
<div className="d-flex align-items-center gap-2">
  <Link
                  to="/live-class/history"
                  className="btn text-white border-0 px-3 py-2"
                  style={{
                    fontSize: "14px",
  background: "linear-gradient(180deg, rgba(216,81,1,1) 35%, rgba(255,154,30,1) 100%)",
                  }}
                >
                  <i class="fa-regular fa-clock me-1"></i>{" "}
                  <span data-translate data-original="History">
                    {" "}
                    History{" "}
                  </span>{" "}
                </Link>{" "}
</div>
            </div>

           <div className="mt-4">
  <h5 style={styles.header}>All Scheduled</h5>
  <div style={styles.tableContainer}>
    {loading ? ( // Use the loading state from Redux
      <div style={{
        textAlign: "center", 
        padding: "40px 20px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "200px"
      }}>
        <BoxLoader title={"Live class loading..."} />
      </div>
    ) : view === "Month" ? (
      renderMonthView()
    ) : (
      renderTableView()
    )}
  </div>
</div>
          </div>
        </div>
      </div>

      <style>{`
  /* Rounded Table */
  .today-highlight {
    background-color: #F3F3FC !important;
  }
  .today-highlight-border : {
    border-bottom : 1px solid black !important
  }

  .table-rounded {
    border-collapse: separate !important;
    border-spacing: 0 !important;
    width: 100% !important;
    border-radius: 8px !important;
    overflow: hidden !important;
  }

  .table-rounded thead th {
    border: 1px solid #E3E8ED !important;
    border-top: none !important;
    border-left: none !important;
  }

  .table-rounded thead th:first-child {
    border-top-left-radius: 8px !important;
  }

  .table-rounded thead th:last-child {
    border-top-right-radius: 8px !important;
  }

  .table-rounded tbody td {
    border: 1px solid #E3E8ED !important;
    border-top: none !important;
  }

  .table-rounded tbody tr:last-child td:first-child {
    border-bottom-left-radius: 8px !important;
  }

  .table-rounded tbody tr:last-child td:last-child {
    border-bottom-right-radius: 8px !important;
  }

  .table-rounded thead {
    background-color: #f3f3f3 !important;
  }

  /* Event Box */
  .eventBox {
    transition: box-shadow 0.3s ease !important, transform 0.3s ease !important;
    box-shadow: inset 0 0 0 2px rgba(0, 0, 0, 0.1) !important;
  }

  .eventBox:hover {
    box-shadow: inset 0 0 0 2px rgba(0, 0, 0, 0.2) !important, 0 4px 12px rgba(0, 0, 0, 0.2) ;
    transform: translateY(-2px);
  }

  /* Empty Cell */
  .empty-cell {
    cursor: pointer !important;
  }

  .empty-cell:hover {
    background-color: #f0f0f0;
  }
`}</style>
    </div>
  );
};

export default Live_Class;