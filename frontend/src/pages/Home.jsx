import React, { useContext, useEffect, useState, useRef } from "react";
import { FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/userContext";
import avatar from "../assets/avatar.png";
import askpermission from "../assets/DashbordIcons/askpermission.png";
import contact from "../assets/DashbordIcons/contactus.png";
import goin from "../assets/DashbordIcons/go-in.png";
import leave from "../assets/DashbordIcons/leave.png";
import logbook from "../assets/DashbordIcons/logbook.png";
import permissions from "../assets/DashbordIcons/permissions.png";
import settings from "../assets/DashbordIcons/settings.png";
import DashboardTab from "../components/DashboardTab";
import axios from "axios";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";

const Home = () => {
  const { user,token } = useAuth();
  localStorage.setItem("token", token); // Store token in localStorage
  const navigate = useNavigate();
  
  const [logs, setLogs] = useState([]);
  const logsRef = useRef([]);
  const [roomLoading, setRoomLoading] = useState(true);
  
  const [notificationCount, setNotificationCount] = useState(0);
  const [unreadPermissionsCount, setUnreadPermissionsCount] = useState(0);
  const [notificationLoading, setNotificationLoading] = useState(true);
  const [isDataFetched, setIsDataFetched] = useState(false);
  
  const [roomError, setRoomError] = useState(null);
  const [notificationError, setNotificationError] = useState(null);
  const [doorStatus, setDoorStatus] = useState(null);
  const [doorStatusLoading, setDoorStatusLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      if (!user?._id) {
        setNotificationLoading(false);
        return;
      }

      try {
        setNotificationLoading(true);
        const token = localStorage.getItem("token");

        const permissionResponse = await axios.get("/api/permission/my-requests", {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });

        if (permissionResponse.status === 200) {
          // Count only permissions with notificationStatus === "unread"
          const unreadCount = permissionResponse.data.filter(
            p => p.status !== "Pending" && p.notificationStatus === "unread"
          ).length;
          setUnreadPermissionsCount(unreadCount);
        }

        const logResponse = await axios.get(`/api/contactus/user/${user._id}`);
        const logData = logResponse.data;
        const filteredNotificationCount = logData.filter(
          (log) => log.user.objId.toString() === user._id && 
                   log.reply !== null && 
                   log.userstatus === "unread"
        );
        setNotificationCount(filteredNotificationCount.length);
        setIsDataFetched(true);
      } catch (err) {
        setNotificationError("Failed to fetch notifications");
      } finally {
        setNotificationLoading(false);
      }
    };

    fetchNotifications();
  }, [user?._id]);

  useEffect(() => {
    if (!user?.userId) {
      setRoomLoading(false);
      return;
    }

    const fetchRoomLogs = async () => {
      try {
        const response = await axios.get(`/api/history/get-history?userId=${user.userId}`);
        const logData = response.data;
        logsRef.current = logData;
        setLogs(logData);
      } catch (error) {
        setRoomError("Failed to fetch room history");
      } finally {
        setRoomLoading(false);
      }
    };

    if (logsRef.current.length === 0) {
      fetchRoomLogs();
    } else {
      setLogs(logsRef.current);
    }
  }, [user?.userId]);

  const latestLog = logs.reduce((latest, log) => {
    if (!latest || new Date(log.entryTime) > new Date(latest.entryTime)) {
      return log;
    }
    return latest;
  }, null);

  useEffect(() => {
    // Fetch door status when we have a latest log with a doorCode
    const fetchDoorStatus = async () => {
      if (!latestLog?.doorCode) {
        setDoorStatusLoading(false);
        return;
      }

      try {
        setDoorStatusLoading(true);
        const response = await fetch(`/status/apislt/api/user/btnstatus/${latestLog.doorCode}`);
        if (!response.ok) {
          throw new Error('Failed to fetch door status');
        }
        const data = await response.json();
        setDoorStatus(data.status); // expect status as 1 (online) or 0 (offline)
      } catch (error) {
        console.error('Error fetching door status:', error);
        setDoorStatus('error');
      } finally {
        setDoorStatusLoading(false);
      }
    };

    if (latestLog?.doorCode) {
      fetchDoorStatus();
    }
  }, [latestLog]);

  const getStatusColor = () => {
    if (doorStatusLoading) return 'bg-red-500';
    if (doorStatus === 1) return 'bg-green-500'; // Online
    if (doorStatus === 0) return 'bg-red-500'; // Offline// For unknown/error
  };

  const getStatusText = () => {
    if (doorStatus === 1) return 'Online';
    if (doorStatus === 0) return 'Offline';
  };

  // Calculate total unread notifications
  const totalUnreadNotifications = notificationCount + unreadPermissionsCount;

  return (
    <div>
      <div>
        <ScrollToTop />
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-gray-500 dark:text-slate-400">Hello,</p>
            {!!user && (
              <h1 className="text-2xl font-semibold dark:text-white">
                {user.firstName} {user.lastName}
              </h1>
            )}
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button 
                onClick={() => navigate("/notification")} 
                className="text-yellow-400 text-3xl mt-1"
              >
                <FaBell />
                {totalUnreadNotifications > 0 && (
                  <span className="absolute top-0 right-0 text-xs text-white bg-red-500 rounded-full w-4 h-4 flex items-center justify-center">
                    {totalUnreadNotifications}
                  </span>
                )}
              </button>
            </div>
            <img
              src={user?.profilePicture || avatar}
              alt="User Avatar"
              className="w-12 h-12 rounded-full object-cover cursor-pointer"
              onClick={() => navigate("/profile")}
              onError={(e) => (e.target.src = avatar)}
            />
          </div>
        </div>

        {user?.faceCount === 0 && (
          <div className="bg-red-200 text-red-700 p-4 mb-6 rounded-lg">
            Face Registration not complete. Please complete the registration process.{" "}
            <button
              onClick={() => navigate("/face-registration")}
              className="text-blue-500 hover:text-blue-700"
            >
              Click here
            </button>
          </div>
        )}

        {roomLoading ? (
          <p className="text-center text-gray-500"></p>
        ) : roomError ? (
          <p className="text-center text-red-500">{roomError}</p>
        ) : latestLog ? (
          <div>
            
            <div className="flex justify-between items-center px-1 mb-3">
            <p className="text-gray-600 dark:text-slate-300 ">Dashboard</p><span className="text-gray-600 dark:text-slate-300">
                  {new Date().toLocaleDateString("en-US", { 
                    weekday: "long", 
                    day: "numeric", 
                    month: "long" 
                  })}
                </span>
                
              </div>
            <div className="bg-slate-700 dark:bg-slate-900 text-white rounded-lg p-4 mb-6">

              <div className="flex justify-between items-center mt-2">
                <p>
                  Door ID: {latestLog.doorCode || "Unknown Door"}{" "}
                </p>
                <div className="flex items-center gap-2">
                  <span className={`inline-block w-3 h-3 rounded-full ${getStatusColor()}`}></span>
                  <span className="text-base text-white">{getStatusText()}</span>
                </div>
              </div>
              <p className="mt-2">Room: {latestLog.roomName || "Unknown Room"}</p>
              <p>
                Last In Time:&nbsp;
                {latestLog.entryTime
                  ? new Date(latestLog.entryTime).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "N/A"}
              </p>
              <p>
                Last Left Time:&nbsp;
                {latestLog.exitTime
                  ? new Date(latestLog.exitTime).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Currently In Room"}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500"></p>
        )}

        <div className="space-y-4">
          <DashboardTab title="Go In" description="Scan the QR and Face" href="/entrancepage" image={goin} />
          <DashboardTab title="Leave" description="Mark the Leave" href="/markleave" image={leave} />
          <DashboardTab title="Ask Permission" description="Ask permission for Access room" href="/askpermission" image={askpermission} />
          <DashboardTab title="My Permissions" description="Permissions I submitted" href="/mypermissions" image={permissions} />
          <DashboardTab title="Log Book" description="Accessed doors logs" href="/mylogbook" image={logbook} />
          <DashboardTab title="Settings" description="Account and App settings" href="/settings" image={settings} />
          <DashboardTab title="Contact Us" description="Contact us for Emergency" href="/contactus" image={contact} />
        </div>
      </div>
    </div>
  );
};

export default Home;