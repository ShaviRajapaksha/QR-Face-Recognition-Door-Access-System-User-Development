import React, { useContext } from "react";
import { FaBell } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userContext";
import avatar from "../assets/avatar.png";
import askpermission from "../assets/DashbordIcons/askpermission.png";
import contact from "../assets/DashbordIcons/contactus.png";
import goin from "../assets/DashbordIcons/go-in.png";
import leave from "../assets/DashbordIcons/leave.png";
import logbook from "../assets/DashbordIcons/logbook.png";
import permissions from "../assets/DashbordIcons/permissions.png";
import settings from "../assets/DashbordIcons/settings.png";
import DashboardTabLanding from "../components-landing/DashboardTab-Landing";
import FooterLanding from "../components-landing/Footer-Landing";
import LandingPageHeader from "../components-landing/Header-Landing";
import { toast, Toaster } from "react-hot-toast";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";

const Home = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 mt-10 ">
      <ScrollToTop />      {/* Static LandingPageHeader */}
      <div className="fixed top-0 left-0 w-full z-50 mb-10">
        <LandingPageHeader />
      </div>

      {/* Main Content */}
      <div className="pt-16 pb-12 flex justify-center min-h-screen bg-gray-50 dark:bg-slate-600">
        <div className="bg-white shadow-md rounded-md p-8 w-full max-w-md dark:bg-slate-800">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-gray-500 dark:text-slate-400">Hello,</p>
              <h1 className="text-2xl font-semibold dark:text-white">Kasun Perera</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <button
                  onClick={() => navigate("/NotificationLanding")}
                  className="text-yellow-400 text-3xl mt-1"
                >
                  <FaBell />
                  <span className="absolute top-0 right-0 text-xs text-white bg-red-500 rounded-full w-4 h-4 flex items-center justify-center">
                    3 {/* Placeholder for notification count */}
                  </span>
                </button>
              </div>
              <img
                src={user?.profilePicture || avatar}
                alt="User Avatar"
                className="w-12 h-12 rounded-full object-cover cursor-pointer"
                onClick={() => navigate("/ProfileLanding")}
                onError={(e) => (e.target.src = avatar)}
              />
            </div>
          </div>

          {/* Room Information (Static Data) */}
          <div>
            <p className="text-gray-600 dark:text-slate-300 mb-2">Dashboard</p>
            <div className="bg-slate-700 dark:bg-slate-900 text-white rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-sm">
                  {new Date().toLocaleDateString("en-US", {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </span>
                <i className="fas fa-calendar-alt"></i>
              </div>
              <p className="mt-2">Room: Conference Room</p>
              <p>Last In Time: 08:00 AM</p>
              <p>Last Left Time: 10:00 AM</p>
            </div>
          </div>

          {/* Dashboard Tabs */}
          <div className="space-y-4">
            <DashboardTabLanding
              title="Go In"
              description="Scan the QR and Face"
              href="/EntrancePageLanding"
              image={goin}
            />
            <DashboardTabLanding
              title="Leave"
              description="Mark the Leave"
              href="/MarkLeaveLanding"
              image={leave}
            />
            <DashboardTabLanding
              title="Ask Permission"
              description="Ask permission for Access room"
              href="/AskPermissionLanding"
              image={askpermission}
            />
            <DashboardTabLanding
              title="My Permissions"
              description="Permissions I submitted"
              href="/MyPermissionsLanding"
              image={permissions}
            />
            <DashboardTabLanding
              title="Log Book"
              description="Accessed doors logs"
              href="/MyLogbookLanding"
              image={logbook}
            />
            <DashboardTabLanding
              title="Settings"
              description="Account and App settings"
              href="/SettingsLanding"
              image={settings}
            />
            <DashboardTabLanding
              title="Contact Us"
              description="Contact us for Emergency"
              href="/ContactUsLanding"
              image={contact}
            />
          </div>
        </div>
      </div>
      <FooterLanding />
    </div>
  );
};

export default Home;