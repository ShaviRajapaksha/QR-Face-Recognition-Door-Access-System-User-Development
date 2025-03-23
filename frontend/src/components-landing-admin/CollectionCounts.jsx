import React, { useEffect, useState } from "react";
import { FaCheckCircle, FaCommentAlt, FaDoorOpen, FaUsers } from "react-icons/fa";

const CollectionCounts = () => {
  const [doorsCount, setDoorsCount] = useState(0);
  const [usersCount, setUsersCount] = useState(0);
  const [historiesCount, setHistoriesCount] = useState(0);
  const [todayCount, setTodayCount] = useState(0);
  const [messagesCount, setMessagesCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [activeDoorsCount, setActiveDoorsCount] = useState(0);

  // Set dummy data for all counts
  useEffect(() => {
    // Dummy data for collection counts
    setDoorsCount(25); // Total doors
    setUsersCount(150); // Total users
    setHistoriesCount(500); // Total access attempts
    setMessagesCount(10); // Total messages

    // Dummy data for today's access attempts
    setTodayCount(20); // Today's access attempts

    // Dummy data for unread messages
    setUnreadCount(3); // Unread messages

    // Dummy data for active doors
    setActiveDoorsCount(15); // Active doors
  }, []);

  return (
    <div>
      {/* Metrics Section */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Users Card */}
        <div className="p-4 bg-white dark:bg-slate-600 dark:text-slate-200 rounded-lg shadow-md flex items-center gap-4">
          <div className="text-blue-500 text-3xl">
            <FaUsers />
          </div>
          <div>
            <h3 className="text-gray-600 dark:text-slate-300 text-sm">Total Users</h3>
            <p className="text-2xl font-bold">{usersCount}</p>
          </div>
        </div>

        {/* Active Doors Card */}
        <div className="p-4 bg-white dark:bg-slate-600 dark:text-slate-200 rounded-lg shadow-md flex items-center gap-4">
          <div className="text-green-500 text-3xl">
            <FaDoorOpen />
          </div>
          <div>
            <h3 className="text-gray-600 dark:text-slate-300 text-sm">Active Doors</h3>
            <p className="text-2xl font-bold">{activeDoorsCount}</p>
            <p className="text-green-500 text-sm">{doorsCount} of total doors</p>
          </div>
        </div>

        {/* Access Attempts Card */}
        <div className="p-4 bg-white dark:bg-slate-600 dark:text-slate-200 rounded-lg shadow-md flex items-center gap-4">
          <div className="text-yellow-500 text-3xl">
            <FaCheckCircle />
          </div>
          <div>
            <h3 className="text-gray-600 dark:text-slate-300 text-sm">Access Attempts (24h)</h3>
            <p className="text-2xl font-bold">{todayCount}</p>
            <p className="text-yellow-500 text-sm">{historiesCount} of total Attempts</p>
          </div>
        </div>

        {/* Unread Messages Card */}
        <div className="p-4 bg-white dark:bg-slate-600 dark:text-slate-200 rounded-lg shadow-md flex items-center gap-4">
          <div className="text-purple-500 text-3xl">
            <FaCommentAlt />
          </div>
          <div>
            <h3 className="text-gray-600 dark:text-slate-300 text-sm">Unread Messages</h3>
            <p className="text-2xl font-bold">{unreadCount}</p>
            <p className="text-purple-500 text-sm">{messagesCount} of total Messages</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectionCounts;