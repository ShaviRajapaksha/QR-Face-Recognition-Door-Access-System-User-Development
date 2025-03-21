import React from 'react';
import Header from '../components-landing-admin/Header';
import Sidebar from '../components-landing-admin/Sidebar';
import UserList from '../components-landing-admin/UserList';
import LandingPageHeader from "../components-landing/Header-Landing";
import FooterLanding from "../components-landing/Footer-Landing";
import logo_landing from "../assets/logo_landing.png";
import { Menu, X } from "lucide-react";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";


const Users = () => {
  return (
    <div className="min-h-screen bg-gray-50 mt-10 ">
    {/* Static LandingPageHeader */}
    <ScrollToTop />
    <div className="fixed top-0 left-0 w-full z-50 mb-10">
      <LandingPageHeader />
    </div>
    <div className="flex h-full dark:bg-slate-700 mt-14">
      <Sidebar />
      <div className="flex-1">
        <Header />
        
        <div className="p-6 space-y-4 ">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
            User Management
          </h2>
        
        <UserList />

      </div>  
      </div>
    </div>
    <FooterLanding/>
    </div>
  );
};

export default Users;