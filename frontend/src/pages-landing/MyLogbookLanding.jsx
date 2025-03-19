import React, { useState } from "react";
import { GoChevronLeft } from "react-icons/go";
import { Link } from "react-router-dom";
import NotUsed from "../assets/notused.png";
import Used from "../assets/used.png";
import LogCard from "../components/LogCard";
import FooterLanding from "../components-landing/Footer-Landing";
import LandingPageHeader from "../components-landing/Header-Landing";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";



export default function MyLogbook() {
  const [logs, setLogs] = useState([
    {
      doorCode: "D123",
      roomName: "Room 101",
      location: "Branch A",
      entryTime: "2025-03-19T09:00:00",
      exitTime: "2025-03-19T10:00:00",
    },
    {
      doorCode: "D124",
      roomName: "Room 102",
      location: "Branch B",
      entryTime: "2025-03-19T11:00:00",
      exitTime: "2025-03-19T12:00:00",
    },
    // Add more dummy log data here
  ]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState(""); // State for text search
  const [selectedDate, setSelectedDate] = useState(""); // State for date filter

  // Filter logs based on the search term and selected date
  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.doorCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.roomName?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDate =
      selectedDate === "" || // No date filter applied
      (log.entryTime &&
        new Date(log.entryTime).toLocaleDateString("en-CA") === selectedDate); // Match entry date to selected date

    return matchesSearch && matchesDate;
  });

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
        <span className="font-semibold">My LogBook</span>
      </div>

      {/* Search Section */}
      <div className="mb-4">
        {/* Text Search */}
        <input
          type="text"
          className="w-full p-2 mb-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white dark:border-gray-600"
          placeholder="Door Code or Room Name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Date Picker */}
        <input
          type={selectedDate ? "date" : "text"} // Dynamically switch between "text" and "date"
          className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:text-white dark:border-slate-600"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          onFocus={(e) => (e.target.type = "date")} // Switch to "date" on focus
          onBlur={(e) => (e.target.type = selectedDate ? "date" : "text")} // Switch back if no date
          placeholder="Select a date"
        />
      </div>

      {/* Logs Section */}
      {loading ? (
        <p className="dark:text-slate-300">Loading...</p>
      ) : filteredLogs.length === 0 ? (
        <div className="flex justify-center items-center py-8">
          <p className="pl-4 text-gray-500">No log details found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredLogs.map((log, index) => (
            <LogCard
              key={index}
              room="Room"
              roomcode={log.doorCode || "Unknown Code"}
              door={log.roomName || "Unknown Room"}
              branch={log.location || "Unknown Code"}
              entryTime={
                log.entryTime
                  ? new Date(log.entryTime).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : ""
              }
              exitTime={
                log.exitTime
                  ? new Date(log.exitTime).toLocaleTimeString("en-IN", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "Currently In Room"
              }
              date={
                log.entryTime
                  ? new Date(log.entryTime).toLocaleDateString("en-IN")
                  : ""
              }
              state={log.entryTime ? Used : NotUsed}
            />
          ))}
        </div>
      )}
    </div>
    </div>
       <FooterLanding />
    </div>
  );
}
