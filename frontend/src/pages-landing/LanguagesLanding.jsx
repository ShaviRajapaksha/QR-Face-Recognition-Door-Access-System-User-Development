import React from 'react';
import { GoChevronLeft } from "react-icons/go";
import { useNavigate } from "react-router-dom";
import FooterLanding from "../components-landing/Footer-Landing";
import LandingPageHeader from "../components-landing/Header-Landing";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";



const Languages = () => {
  const navigate = useNavigate();

  const handleBackNavigation = () => {
    navigate(-1); // Go back to the previous page
  };

  return (
    <div className="min-h-screen bg-gray-50 mt-10 ">
    {/* Static LandingPageHeader */}
    <ScrollToTop />
    <div className="fixed top-0 left-0 w-full z-50 mb-10">
      <LandingPageHeader />
    </div>
    <div className="pt-16 pb-12 flex justify-center min-h-screen bg-gray-50 dark:bg-slate-600">
    <div className="bg-white shadow-md rounded-md p-8 w-full max-w-md dark:bg-slate-800">       <div className="title flex items-center space-x-2 mb-8 dark:text-white">
        <GoChevronLeft className="cursor-pointer" onClick={handleBackNavigation} />
        <span className="font-semibold dark:text-white">Languages</span>
      </div>

      {/* Language Button */}
      <button
        className="flex items-center w-full p-4 rounded-md cursor-pointer bg-slate-100 dark:bg-slate-700 dark:text-slate-200 mb-4 hover:bg-slate-200 dark:hover:bg-slate-600 transition-all"
      >
        <div
          className="w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center bg-slate-400"
        >
          {/* Icon could be added here */}
        </div>
        English
      </button>
      </div>
      </div>
      <FooterLanding />
      {/* You can add more language buttons here in the future */}
    </div>
  );
};

export default Languages;
