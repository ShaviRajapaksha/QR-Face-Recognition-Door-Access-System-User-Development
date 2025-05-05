import React, { useState, useEffect } from 'react';

const ApprovedPermissionCard = ({ permission }) => {
  const { roomName, location, door, inTime, outTime, date, message } = permission;
  const [doorStatus, setDoorStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoorStatus = async () => {
      if (!door || !door.doorCode) {
        setLoading(false);
        return;
      }

      try {
        // Use the actual door code from the permission object
        const response = await fetch(`/status/apislt/api/user/btnstatus/${door.doorCode}`);
        if (!response.ok) {
          throw new Error('Failed to fetch door status');
        }
        
        const data = await response.json();
        
        // Set the status directly as it comes from the API
        // 1 = online, 0 = offline
        setDoorStatus(data.status);
      } catch (error) {
        console.error('Error fetching door status:', error);
        setDoorStatus('error');
      } finally {
        setLoading(false);
      }
    };

    fetchDoorStatus();
  }, [door]);

  const getStatusColor = () => {
    if (loading) return 'bg-gray-400'; // Use gray for loading
    if (doorStatus === 1) return 'bg-green-500'; // Online
    if (doorStatus === 0) return 'bg-red-500'; // Offline
    return 'bg-yellow-500'; // For unknown/error
  };

  const getStatusText = () => {
    if (loading) return 'Loading...';
    if (doorStatus === 1) return 'Online';
    if (doorStatus === 0) return 'Offline';
    if (doorStatus === 'error') return 'Status Unknown';
    return 'N/A';
  };

  console.log('Door status:', doorStatus);
  
  return (
    <div className="p-4 bg-slate-100 dark:bg-slate-700 rounded-lg shadow-md">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold dark:text-white">{door?.roomName || roomName}</h2>
        <div className="flex items-center gap-2">
          <span className="dark:text-white font-bold">{door?.doorCode || "N/A"}</span>
        </div>
      </div>
      
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold dark:text-white"></h2>
        <div className="flex items-center gap-2">
          <span className={`inline-block w-3 h-3 rounded-full ${getStatusColor()}`}></span>
          <span className="text-base dark:text-white">{getStatusText()}</span>
        </div>
      </div>
      
      <div className="space-y-2 text-gray-600 dark:text-slate-200">
        <div className="flex justify-between">
          <span>Room</span>
          <span className="text-gray-800 dark:text-slate-200">{roomName}</span>
        </div>
        <div className="flex justify-between">
          <span>Location</span>
          <span className="text-gray-800 dark:text-slate-200">{location}</span>
        </div>
        <div className="flex justify-between">
          <span>In Time</span>
          <span className="font-medium text-gray-800 dark:text-slate-200">{inTime}</span>
        </div>
        <div className="flex justify-between">
          <span>Out Time</span>
          <span className="font-medium text-gray-800 dark:text-slate-200">{outTime}</span>
        </div>
        <div className="flex justify-between">
          <span>Date</span>
          <span className="font-medium text-gray-800 dark:text-slate-200">{new Date(date).toLocaleDateString()}</span>
        </div>
        {message && (
          <div>
            <span className="block text-sm font-medium text-gray-600 dark:text-slate-200 mb-2">Message</span>
            <span className="block mt-2 font-mono bg-gray-200 dark:bg-slate-600 rounded-lg text-slate-600 dark:text-slate-200 px-2 py-1">
              {message}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApprovedPermissionCard;