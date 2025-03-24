import React, { useState } from 'react';

const RecentAccessDoors = () => {
  const itemsPerPage = 8;
  const [currentPage, setCurrentPage] = useState(0);

  // Dummy data for recent access records
  const dummyAccessRecords = [
    {
      _id: '1',
      door: {
        doorCode: 'D101',
        roomName: 'Conference Room',
        location: 'Building A, Floor 1',
      },
      user: {
        firstName: 'John',
        lastName: 'Doe',
      },
      entryTime: '2023-10-01T14:30:00Z',
      exitTime: '2023-10-01T15:30:00Z',
    },
    {
      _id: '2',
      door: {
        doorCode: 'D202',
        roomName: 'Server Room',
        location: 'Building B, Floor 2',
      },
      user: {
        firstName: 'Jane',
        lastName: 'Smith',
      },
      entryTime: '2023-10-02T09:15:00Z',
      exitTime: null, // Still in the room
    },
    {
      _id: '3',
      door: {
        doorCode: 'D303',
        roomName: 'Lobby',
        location: 'Building A, Ground Floor',
      },
      user: {
        firstName: 'Alice',
        lastName: 'Johnson',
      },
      entryTime: '2023-10-03T10:00:00Z',
      exitTime: '2023-10-03T11:00:00Z',
    },
    {
      _id: '4',
      door: {
        doorCode: 'D404',
        roomName: 'Office 1',
        location: 'Building C, Floor 3',
      },
      user: {
        firstName: 'Bob',
        lastName: 'Brown',
      },
      entryTime: '2023-10-04T12:00:00Z',
      exitTime: '2023-10-04T13:00:00Z',
    },
    {
      _id: '5',
      door: {
        doorCode: 'D505',
        roomName: 'Office 2',
        location: 'Building C, Floor 3',
      },
      user: {
        firstName: 'Charlie',
        lastName: 'Davis',
      },
      entryTime: '2023-10-05T14:00:00Z',
      exitTime: null, // Still in the room
    },
  ];

  // Calculate total pages
  const totalPages = Math.ceil(dummyAccessRecords.length / itemsPerPage);

  // Get the current page data
  const currentRecords = dummyAccessRecords.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  // Handlers for pagination
  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePageClick = (pageIndex) => {
    setCurrentPage(pageIndex);
  };

  return (
    <div className="p-4 border dark:border-none rounded-lg shadow-sm bg-white dark:bg-slate-600">
      <h2 className="text-xl font-semibold dark:text-slate-100 mb-4">Recent Access</h2>

      {/* Table */}
      <div>
        <table className="w-full mt-4 bg-white dark:bg-slate-700 shadow-md rounded-lg overflow-hidden">
          <thead>
            <tr className="text-left bg-gray-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-gray-300 dark:border-slate-400">
              <th className="p-4">Door Code</th>
              <th className="p-4">Room Name</th>
              <th className="p-4">Location</th>
              <th className="p-4">User</th>
              <th className="p-4">Entry Time</th>
              <th className="p-4">Exit Time</th>
            </tr>
          </thead>
          <tbody>
            {currentRecords.map((record, index) => (
              <tr key={index} className="hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300">
                <td className="p-3 border-t border-gray-400 dark:border-slate-500">
                  {record.door.doorCode}
                </td>
                <td className="p-3 border-t border-gray-400 dark:border-slate-500">
                  {record.door.roomName}
                </td>
                <td className="p-3 border-t border-gray-400 dark:border-slate-500">
                  {record.door.location}
                </td>
                <td className="p-3 border-t border-gray-400 dark:border-slate-500">
                  {record.user
                    ? `${record.user.firstName} ${record.user.lastName}`
                    : 'Unknown User'}
                </td>
                <td className="p-3 border-t border-gray-400 dark:border-slate-500">
                  {new Date(record.entryTime).toLocaleString()}
                </td>
                <td className="p-3 border-t border-gray-400 dark:border-slate-500">
                  {record.exitTime ? new Date(record.exitTime).toLocaleString() : 'Still in the room'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-between items-center mt-4">
        <button
          onClick={handlePrev}
          disabled={currentPage === 0}
          className={`px-4 py-2 rounded ${
            currentPage === 0
              ? 'bg-gray-200 text-gray-400 dark:bg-slate-500 cursor-not-allowed'
              : 'bg-blue-600 dark:bg-slate-800 text-white hover:bg-blue-700'
          }`}
        >
          Previous
        </button>

        {/* Page Numbers */}
        <div className="flex gap-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => handlePageClick(index)}
              className={`px-3 py-1 rounded ${
                currentPage === index
                  ? 'bg-blue-700 dark:bg-slate-800 text-white'
                  : 'bg-gray-200 dark:bg-slate-500 dark:text-gray-100 text-gray-600 hover:bg-gray-300'
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={currentPage === totalPages - 1}
          className={`px-4 py-2 rounded ${
            currentPage === totalPages - 1
              ? 'bg-gray-200 text-gray-400 dark:bg-slate-500 cursor-not-allowed'
              : 'bg-blue-600 dark:bg-slate-800 text-white hover:bg-blue-700'
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default RecentAccessDoors;