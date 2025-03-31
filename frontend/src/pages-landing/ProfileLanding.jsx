import React, { useState } from 'react';
import { FaChevronRight } from 'react-icons/fa';
import { FiEdit } from 'react-icons/fi';
import { GoChevronLeft } from "react-icons/go";
import { Link, useNavigate } from 'react-router-dom';
import avatar from "../assets/avatar.png"; // Default avatar image
import FooterLanding from "../components-landing/Footer-Landing";
import LandingPageHeader from "../components-landing/Header-Landing";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";



const Profile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Dummy user data
  const user = {
    profilePicture: avatar, // Use the default avatar as a fallback
    firstName: "John",
    lastName: "Doe",
    userId: "12345",
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/signin');
  };

  // Function to handle navigation
  const handleNavigation = (path) => {
    navigate(path);
  };

  if (loading) {
    return <div className="flex justify-center dark:bg-slate-800 items-center min-h-screen">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  }

  return (
    <div className="min-h-screen bg-gray-50 mt-10 ">
    {/* Static LandingPageHeader */}
    <ScrollToTop />
    <div className="fixed top-0 left-0 w-full z-50 mb-10">
      <LandingPageHeader />
    </div>
    <div className="pt-16 pb-12 flex justify-center min-h-screen bg-gray-50 dark:bg-slate-600">
    <div className="bg-white shadow-md rounded-md p-8 w-full max-w-md dark:bg-slate-800">       
      <div className="title flex items-center space-x-2 mb-8 dark:text-white">
        <GoChevronLeft className="cursor-pointer" onClick={() => navigate('/HomeLanding')} />
        <span className="font-semibold">Profile</span>
      </div>

      {/* Profile Picture and User Info */}
      <div className="flex flex-col items-center mb-6">
        <div className="relative ">
          <img
            src={user.profilePicture}
            onError={(e) => (e.target.src = avatar)}
            className="w-32 h-32 object-cover rounded-full"
          />
          <button className="absolute bottom-0 right-0 p-1 bg-black rounded-full">
            <Link to="/upload-picture">
              <FiEdit className="text-white" />
            </Link>
          </button>
        </div>
        <h2 className="mt-4 text-xl font-semibold text-gray-800">
          {user.firstName} {user.lastName}
        </h2>
      </div>

      {/* Profile Details */}
      <div className="w-full space-y-4">
        <div className="flex justify-between items-center py-2 border-b border-gray-300 dark:text-slate-200">
          <span className="text-gray-500 dark:text-slate-200">User ID</span>
          <span className="text-gray-400">{user.userId}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-300 cursor-pointer">
          <span className="text-gray-500 dark:text-slate-200">User Name</span>
          <span className="text-gray-600 dark:text-slate-300">{user.firstName} {user.lastName}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-300 cursor-pointer">
          <span className="text-gray-500 dark:text-slate-200">Password</span>
          <FaChevronRight className="text-gray-600" />
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-300 cursor-pointer">
          <span className="text-gray-500 dark:text-slate-200">Profile Picture</span>
          <div className="flex items-center space-x-2">
            <FaChevronRight className="text-gray-600" />
          </div>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-300 cursor-pointer">
          <span className="text-gray-500 dark:text-slate-200">Face ID</span>
          <div className="flex items-center space-x-2">
            <FaChevronRight className="text-gray-600" />
          </div>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-gray-300 cursor-pointer" onClick={() => handleNavigation('/SettingsLanding')}>
          <span className="text-gray-500 dark:text-slate-200">Settings</span>
          <FaChevronRight className="text-gray-600" />
        </div>

        {/* Log Out */}
        <div className="flex justify-center py-4">
          <a href="/" className="text-red-500">Log out</a>
        </div>
      </div>
    </div>
    </div>
      <FooterLanding />
    </div>
  );
};

export default Profile;
