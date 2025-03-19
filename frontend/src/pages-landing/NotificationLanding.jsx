import React, { useState, useEffect } from "react";
import { GoChevronLeft } from "react-icons/go";
import { Link } from "react-router-dom";
import FooterLanding from "../components-landing/Footer-Landing";
import LandingPageHeader from "../components-landing/Header-Landing";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";



export default function Notification() {
  const [notifications, setNotifications] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Dummy data for notifications and permissions
  useEffect(() => {
    setLoading(true);
    // Dummy data for permissions
    const dummyPermissions = [
      { _id: "1", status: "Approved", roomName: "Room A", updatedAt: "2025-03-19T12:00:00" },
      { _id: "2", status: "Rejected", roomName: "Room B", updatedAt: "2025-03-18T14:00:00" },
    ];
    setPermissions(dummyPermissions);

    // Dummy data for notifications
    const dummyNotifications = [
      { _id: "1", message: "Your request has been processed.", reply: "We have approved your request.", userstatus: "unread", updatedAt: "2025-03-19T12:30:00" },    ];
    setNotifications(dummyNotifications);

    setLoading(false);
  }, []);

  // Combine and sort by 'updatedAt'
  const combinedData = [...notifications, ...permissions]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  return (
    <div className="min-h-screen bg-gray-50 mt-10 ">
    {/* Static LandingPageHeader */}
    <ScrollToTop />
    <div className="fixed top-0 left-0 w-full z-50 mb-10">
      <LandingPageHeader />
    </div>
    <div className="pt-16 pb-12 flex justify-center min-h-screen bg-gray-50 dark:bg-slate-600">
    <div className="bg-white shadow-md rounded-md p-8 w-full max-w-md dark:bg-slate-800">       <div className="title flex items-center space-x-2 mb-8 dark:text-white">
        <Link to="/HomeLanding">
          <GoChevronLeft className="cursor-pointer" />
        </Link>
        <span className="font-semibold">My Notifications</span>
      </div>

      {loading ? (
        <div>
          <p>Loading...</p>
        </div>
      ) : error ? (
        <div className="flex justify-center items-center py-8">
          <p className="text-red-500">{error}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {combinedData.length === 0 ? (
            <div className="flex justify-center items-center py-8">
              <p className="text-gray-500">No notifications available.</p>
            </div>
          ) : (
            combinedData.map((item, index) => (
              <div
                key={index}
                className={`p-5 rounded-lg shadow-md space-y-4 transition-all duration-300 
                  ${item.status ? 
                    (item.status === "Approved" ? "bg-green-50 dark:bg-slate-700 border-l-4 border-green-500" : 
                      item.status === "Rejected" ? "bg-red-50 dark:bg-slate-700 border-l-4 border-red-500" : "bg-gray-100 dark:bg-slate-700") : 
                    (item.userstatus === "unread" ? "bg-blue-50 dark:bg-slate-700 border-l-4 border-blue-500" : "bg-gray-100 dark:bg-slate-700")}`}
              >
                <h2 className="text-lg font-bold text-slate-700 dark:text-slate-300">
                  {item.status ? "Permission Request" : "Admin Response"}
                </h2>

                <div className="bg-gray-50 dark:bg-slate-800 p-4 rounded-md">
                  {item.status ? (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">
                        Your request for {item.roomName} access is  
                      </span> 
                      <span className="font-semibold"> {item.status}.</span>
                    </p>
                  ) : (
                    <p className="text-sm text-gray-600 dark:text-gray-400 pb-6">
                      <span className="font-medium">Message:</span> {item.message}
                    </p>
                  )}

                  {item.reply && (
                    <div className="bg-blue-100 dark:bg-slate-500 p-4 rounded-md">
                      <p className="text-sm text-slate-700 dark:text-slate-200">
                        <span className="font-medium">Reply:</span> {item.reply}
                      </p>
                    </div>
                  )}
                </div>

                <p className="text-sm text-right text-gray-500 dark:text-gray-400">
                  {new Date(item.updatedAt).toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata",
                    hour12: true,
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
    </div>
       <FooterLanding />
    </div>
  );
}
