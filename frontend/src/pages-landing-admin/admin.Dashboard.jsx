import axios from "axios";
import React, { useEffect, useState } from "react";
import CollectionCounts from "../components-landing-admin/CollectionCounts";
import CombinedGrowthChart from "../components-landing-admin/CombinedGrowthChart";
import DashboardMetrics from "../components-landing-admin/DashboardMetrics";
import Header from "../components-landing-admin/Header";
import Messages from "../components-landing-admin/Messages";
import PendingRequests from "../components-landing-admin/PendingRequests";
import Sidebar from "../components-landing-admin/Sidebar";
import { toast, Toaster } from 'react-hot-toast';
import LandingPageHeader from "../components-landing/Header-Landing";
import FooterLanding from "../components-landing/Footer-Landing";
import logo_landing from "../assets/logo_landing.png";
import { Menu, X } from "lucide-react";


const Dashboard = () => {
  const userRole = localStorage.getItem('role'); // Assuming you store the role in localStorage

  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  

  const [openIndex, setOpenIndex] = useState(null);



  return (
    <div className="min-h-screen bg-gray-50 mt-14 ">
    {/* Static LandingPageHeader */}
    <div className="fixed top-0 left-0 w-full z-50">
      <LandingPageHeader />
    </div>

    <div className="flex h-full bg-white dark:bg-slate-700 max-h-screen overflow-y-auto  [&::-webkit-scrollbar]:w-2
                      [&::-webkit-scrollbar-track]:rounded-full
                      [&::-webkit-scrollbar-track]:bg-gray-100
                      [&::-webkit-scrollbar-thumb]:rounded-full
                      [&::-webkit-scrollbar-thumb]:bg-gray-300
                      dark:[&::-webkit-scrollbar-track]:bg-slate-800
                      dark:[&::-webkit-scrollbar-thumb]:bg-slate-500mt-14">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <div className="flex-1 p-6">
          {/* Dashboard Metrics Section for Super Admin */}
          {userRole === 'SuperAdmin' && (
            <div className="mt-2">
              <div className="p-6 bg-white dark:bg-slate-600 dark:text-slate-200 border dark:border-none rounded-lg shadow-md mt-8">
                <h3 className="text-lg font-semibold text-gray-700 dark:text-slate-200">Growth Metrics</h3>
              </div>
            </div>
          )}

          {/* Collection Counts Section for Admin */}
          {userRole !== 'SuperAdmin' && (
            <div>
              <div>
                <CollectionCounts />
              </div>
              {/* Access Requests Section */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-6 bg-white dark:bg-slate-600 dark:text-slate-200 border dark:border-none rounded-lg shadow-md ">
                  <h3 className="text-gray-600 dark:text-slate-200 text-lg mb-4">Pending Requests</h3>
                  <PendingRequests />
                </div>
                {/* Messages */}
                <div className="p-6 bg-white dark:bg-slate-600 dark:text-slate-200 border dark:border-none rounded-lg shadow-md">
                  <Messages />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    <FooterLanding />
    </div>
  );
};

export default Dashboard;