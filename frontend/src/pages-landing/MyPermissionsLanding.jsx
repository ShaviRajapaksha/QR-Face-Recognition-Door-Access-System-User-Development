import React, { useState } from "react";
import { GoChevronLeft } from "react-icons/go";
import { Link } from "react-router-dom";
import ApprovedPermissionCardLanding from "../components-landing/ApprovedPermissionCard-Landing";
import DeniedPermissionCardLanding from "../components-landing/DeniedPermissionCard-Landing";
import PendingPermissionCardLanding from "../components-landing/PendingPermissionCard-Landing";
import FooterLanding from "../components-landing/Footer-Landing";
import LandingPageHeader from "../components-landing/Header-Landing";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";



export default function MyPermissions() {
  const [activeTab, setActiveTab] = useState("Pending");

  const dummyPermissions = [
    { _id: "1", status: "Approved", name: "Kasun Perera", roomName: "Main Entrance", location: "Building A", door: { roomName: "Main Entrance", doorCode: "1234" }, date: "2025-03-19", inTime: "09:00", outTime: "18:00", message: "Access for maintenance" },
    { _id: "2", status: "Pending", name: "Jane Smith", roomName: "Side Gate", location: "Building B", door: { roomName: "Side Gate", doorCode: "5678" }, date: "2025-03-20", inTime: "10:00", outTime: "16:00", message: "Need access for delivery" },
    { _id: "3", status: "Rejected", name: "Alice Johnson", roomName: "Back Door", location: "Building C", door: { roomName: "Back Door", doorCode: "9101" }, date: "2025-03-18", inTime: "08:00", outTime: "17:00" },
  ];

  const filteredPermissions = dummyPermissions.filter(permission => {
    if (activeTab === "Approved") return permission.status === "Approved";
    if (activeTab === "Pending") return permission.status === "Pending";
    if (activeTab === "Denied") return permission.status === "Rejected";
    return false;
  });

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
        <span className="font-semibold">My Permissions</span>
      </div>

      <div className="flex justify-center mb-6">
        {["Approved", "Pending", "Denied"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-2 px-6 text-sm font-medium ${
              activeTab === tab
                ? "text-blue-500 border-b-2 border-blue-500 dark:text-blue-400 dark:border-blue-400"
                : "text-gray-500"
            } focus:outline-none`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="w-full max-w-md mx-auto space-y-6">
        {filteredPermissions.length === 0 ? (
          <div className="text-center text-gray-500">
            No {activeTab.toLowerCase()} permissions.
          </div>
        ) : (
          filteredPermissions.map((permission) => (
            <div key={permission._id}>
              {activeTab === "Approved" && <ApprovedPermissionCardLanding permission={permission} />}
              {activeTab === "Pending" && <PendingPermissionCardLanding permission={permission} onDelete={() => {}} />}
              {activeTab === "Denied" && <DeniedPermissionCardLanding permission={permission} />}
            </div>
          ))
        )}
      </div>
    </div>
    </div>
      <FooterLanding />
    </div>
  );
}
