import React, { useState } from "react";
import { GoChevronLeft } from "react-icons/go";
import { Link } from "react-router-dom";
import FooterLanding from "../components-landing/Footer-Landing";
import LandingPageHeader from "../components-landing/Header-Landing";
import { toast, Toaster } from "react-hot-toast";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";

export default function AskPermission() {
  const [data, setData] = useState({
    name: "",
    location: "",
    roomName: "",
    door: "",
    date: "",
    inTime: "",
    outTime: "",
    message: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", data);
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
        <span className="font-semibold">Ask Permission</span>
      </div>

      {/* Form Section */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-500 dark:text-slate-200 mb-1">User Name</label>
          <input
            type="text"
            name="name"
            value={data.name}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-slate-100"
            required
          />
        </div>

        <div>
          <label className="block text-gray-500 dark:text-slate-200 mb-1">Door</label>
          <input
            type="text"
            name="door"
            value={data.door}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-slate-100"
            required
          />
        </div>

        <div>
          <label className="block text-gray-500 dark:text-slate-200 mb-1">Location</label>
          <input
            type="text"
            name="location"
            value={data.location}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-slate-100"
            required
          />
        </div>

        <div>
          <label className="block text-gray-500 dark:text-slate-200 mb-1">Date</label>
          <input
            type="date"
            name="date"
            value={data.date}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-slate-100"
            required
          />
        </div>

        <div>
          <label className="block text-gray-500 dark:text-slate-200 mb-1">In Time</label>
          <input
            type="time"
            name="inTime"
            value={data.inTime}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-slate-100"
            required
          />
        </div>

        <div>
          <label className="block text-gray-500 dark:text-slate-200 mb-1">Out Time</label>
          <input
            type="time"
            name="outTime"
            value={data.outTime}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-slate-100"
            required
          />
        </div>

        <div>
          <label className="block text-gray-500 dark:text-slate-200 mb-1">Message</label>
          <textarea
            name="message"
            value={data.message}
            onChange={handleChange}
            rows="3"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 dark:bg-slate-700 dark:text-slate-100"
            required
          />
        </div>

        <div>
          <button
            type="submit"
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-300"
          >
            Submit Request
          </button>
        </div>
      </form>
      </div>
      </div>
    <FooterLanding />
    </div>
  );
}