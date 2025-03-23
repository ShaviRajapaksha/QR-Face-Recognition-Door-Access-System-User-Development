import React, { useState } from 'react';
import { FaBuilding, FaCheckCircle, FaCommentAlt, FaDoorOpen, FaUsers, FaUserShield } from "react-icons/fa";

const DashboardMetrics = () => {
  const [metrics] = useState({
    totalUsersCount: 120,
    totalAdminUsersCount: 10,
    totalCompaniesCount: 25,
    totalDoorsCount: 50,
    totalHistoriesCount: 200,
    totalMessagesCount: 75,
  });

  return (
    <div>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-4 bg-white dark:bg-slate-600 dark:text-slate-200 rounded-lg shadow-md flex items-center gap-4">
          <div className="text-blue-500 text-3xl">
            <FaUsers />
          </div>
          <div>
            <h3 className="text-gray-600 dark:text-slate-300 text-sm">Total Users</h3>
            <p className="text-2xl font-bold">{metrics.totalUsersCount}</p>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-600 dark:text-slate-200 rounded-lg shadow-md flex items-center gap-4">
          <div className="text-cyan-500 text-3xl">
            <FaUserShield />
          </div>
          <div>
            <h3 className="text-gray-600 dark:text-slate-300 text-sm">Total Admin Users</h3>
            <p className="text-2xl font-bold">{metrics.totalAdminUsersCount}</p>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-600 dark:text-slate-200 rounded-lg shadow-md flex items-center gap-4">
          <div className="text-orange-500 text-3xl">
            <FaBuilding />
          </div>
          <div>
            <h3 className="text-gray-600 dark:text-slate-300 text-sm">Total Companies</h3>
            <p className="text-2xl font-bold">{metrics.totalCompaniesCount}</p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="p-4 bg-white dark:bg-slate-600 dark:text-slate-200 rounded-lg shadow-md flex items-center gap-4">
          <div className="text-green-500 text-3xl">
            <FaDoorOpen />
          </div>
          <div>
            <h3 className="text-gray-600 dark:text-slate-300 text-sm">Total Doors</h3>
            <p className="text-2xl font-bold">{metrics.totalDoorsCount}</p>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-600 dark:text-slate-200 rounded-lg shadow-md flex items-center gap-4">
          <div className="text-yellow-500 text-3xl">
            <FaCheckCircle />
          </div>
          <div>
            <h3 className="text-gray-600 dark:text-slate-300 text-sm">Total Access Attempts</h3>
            <p className="text-2xl font-bold">{metrics.totalHistoriesCount}</p>
          </div>
        </div>

        <div className="p-4 bg-white dark:bg-slate-600 dark:text-slate-200 rounded-lg shadow-md flex items-center gap-4">
          <div className="text-purple-500 text-3xl">
            <FaCommentAlt />
          </div>
          <div>
            <h3 className="text-gray-600 dark:text-slate-300 text-sm">Total Messages</h3>
            <p className="text-2xl font-bold">{metrics.totalMessagesCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardMetrics;
