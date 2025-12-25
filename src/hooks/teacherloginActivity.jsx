import { useEffect, useRef } from "react";
import { teacher_activity_create } from "../apiServices/apiConfig";
import { useAuth } from "./authController";

const INITIAL_DELAY_MS = 1 * 60 * 1000; 
const INTERVAL_MS = 1 * 60 * 5000; 

const ActivityProvider = ({ children }) => {
  const { user } = useAuth();
  const intervalRef = useRef(null);
  const delayTimeoutRef = useRef(null);

  useEffect(() => {
    if (!user || !user._id) return;

    const sendActivity = async () => {
      try {
        await teacher_activity_create({ teacherId: user._id });
      } catch (err) {
        console.error("Activity signal failed:", err);
      }
    };

    delayTimeoutRef.current = setTimeout(() => {
      sendActivity();

      intervalRef.current = setInterval(() => {
        sendActivity();
      }, INTERVAL_MS);
    }, INITIAL_DELAY_MS);

    const handleUnload = () => {
      sendActivity();
      clearInterval(intervalRef.current);
      clearTimeout(delayTimeoutRef.current);
    };

    window.addEventListener("beforeunload", handleUnload);

    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(delayTimeoutRef.current);
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, [user]);

  return children;
};

export default ActivityProvider;
