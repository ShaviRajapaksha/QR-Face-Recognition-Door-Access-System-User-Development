import React from "react";
import { GoChevronLeft } from "react-icons/go";
import { Link, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import FooterLanding from "../components-landing/Footer-Landing";
import LandingPageHeader from "../components-landing/Header-Landing";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";



const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  // Handle theme selection
  const handleSelectTheme = (selectedTheme) => {
    if (theme !== selectedTheme) {
      toggleTheme(); // Switch the theme if it's different
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-10 ">
    {/* Static LandingPageHeader */}
    <ScrollToTop />
    <div className="fixed top-0 left-0 w-full z-50 mb-10">
      <LandingPageHeader />
    </div>
    <div className="pt-16 pb-12 flex justify-center min-h-screen bg-gray-50 dark:bg-slate-600">
    <div className="bg-white shadow-md rounded-md p-8 w-full max-w-md dark:bg-slate-800"> 
      <div className="title flex items-center space-x-2 mb-8 dark:text-slate-100">
        <Link to="/SettingsLanding">
          <GoChevronLeft className="cursor-pointer" />
        </Link>
        <span className="font-semibold">Theme</span>
      </div>

      <div className="flex flex-col space-y-4"> {/* Increased spacing between buttons */}
        {/* Light Theme */}
        <button
          className={`flex items-center p-4 rounded-md cursor-pointer transition ${
            theme === "light"
              ? "bg-blue-300 text-white shadow-lg"
              : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
          }`}
          onClick={() => handleSelectTheme("light")}
        >
          <div
            className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
              theme === "light" ? "bg-white border-blue-500" : "border-gray-500"
            }`}
          >
            {theme === "light" && (
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            )}
          </div>
          Light
        </button>

        {/* Dark Theme */}
        <button
          className={`flex items-center p-4 rounded-md cursor-pointer transition ${
            theme === "dark"
              ? "bg-blue-600 text-white shadow-lg"
              : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
          }`}
          onClick={() => handleSelectTheme("dark")}
        >
          <div
            className={`w-6 h-6 rounded-full border-2 mr-4 flex items-center justify-center ${
              theme === "dark" ? "bg-white border-blue-500" : "border-gray-500"
            }`}
          >
            {theme === "dark" && (
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            )}
          </div>
          Dark
        </button>
      </div>
    </div>
    </div>
      <FooterLanding />
    </div>
  );
};

export default ThemeToggle;
