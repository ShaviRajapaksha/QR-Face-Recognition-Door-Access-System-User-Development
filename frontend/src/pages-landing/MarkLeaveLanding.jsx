import React from "react";
import { GoChevronLeft } from "react-icons/go";
import { Link } from "react-router-dom";
import LogCard from "../components/LogCard";
import FooterLanding from "../components-landing/Footer-Landing";
import LandingPageHeader from "../components-landing/Header-Landing";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";



export default function MarkLeave() {
  // Dummy log data
  const latestLog = {
    doorCode: "ROOM123",
    roomName: "Conference Room",
    location: "Main Building",
    entryTime: "08:00 AM",
    exitTime: "10:00 AM",
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-10 ">
    {/* Static LandingPageHeader */}
    <ScrollToTop />
    <div className="fixed top-0 left-0 w-full z-50 mb-10">
      <LandingPageHeader />
    </div>
    <div className="pt-16 pb-12 flex justify-center min-h-screen bg-gray-50 dark:bg-slate-600">
    <div className="bg-white shadow-md rounded-md p-8 w-full max-w-md dark:bg-slate-800">       {/* Title Section */}
      <div className="title flex items-center space-x-2 mb-8 dark:text-white">
        <Link to="/HomeLanding">
          <GoChevronLeft className="cursor-pointer" />
        </Link>
        <span className="font-semibold">Leave</span>
      </div>

      {/* Logs Section */}
      <LogCard
        room="Room"
        roomcode={latestLog.doorCode}
        door={latestLog.roomName}
        branch={latestLog.location}
        entryTime={latestLog.entryTime}
        exitTime={latestLog.exitTime}
        duration="2h 0m"
        date={new Date().toLocaleDateString("en-IN")}
      />
    </div>
    </div>
       <FooterLanding />
\    </div>
  );
}