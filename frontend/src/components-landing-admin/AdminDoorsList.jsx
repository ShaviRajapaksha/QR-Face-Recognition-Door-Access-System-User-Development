import React, { useState } from 'react';

const AdminDoorsList = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const rowsPerPage = 5;

  // Dummy data for doors
  const dummyDoors = [
    {
      _id: '1',
      doorCode: 'D101',
      roomName: 'Conference Room',
      location: 'Building A, Floor 1',
    },
    {
      _id: '2',
      doorCode: 'D202',
      roomName: 'Server Room',
      location: 'Building B, Floor 2',
    },
    {
      _id: '3',
      doorCode: 'D303',
      roomName: 'Lobby',
      location: 'Building A, Ground Floor',
    },
    {
      _id: '4',
      doorCode: 'D404',
      roomName: 'Office 1',
      location: 'Building C, Floor 3',
    },
    {
      _id: '5',
      doorCode: 'D505',
      roomName: 'Office 2',
      location: 'Building C, Floor 3',
    },
    {
      _id: '6',
      doorCode: 'D606',
      roomName: 'Meeting Room',
      location: 'Building A, Floor 2',
    },
    {
      _id: '7',
      doorCode: 'D707',
      roomName: 'Storage Room',
      location: 'Building B, Basement',
    },
  ];

  // Pagination Handlers
  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < Math.ceil(dummyDoors.length / rowsPerPage) - 1)
      setCurrentPage(currentPage + 1);
  };

  const handlePageClick = (pageIndex) => {
    setCurrentPage(pageIndex);
  };

  const totalPages = Math.ceil(dummyDoors.length / rowsPerPage);
  const paginatedDoors = dummyDoors.slice(
    currentPage * rowsPerPage,
    (currentPage + 1) * rowsPerPage
  );

  return (
    <div className="p-4 border dark:border-none rounded-lg shadow-sm bg-white dark:bg-slate-600">
      <h2 className="text-xl font-semibold mb-4 text-slate-700 dark:text-slate-100">
        Doors Created by Admin
      </h2>

      <table className="w-full mt-4 bg-white dark:bg-slate-700 shadow-md rounded-lg overflow-hidden">
        <thead>
          <tr className="text-left bg-gray-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-b border-gray-300 dark:border-slate-400">
            <th className="p-4">Door Code</th>
            <th className="p-4">Room Name</th>
            <th className="p-4">Location</th>
          </tr>
        </thead>
        <tbody>
          {paginatedDoors.map((door) => (
            <tr
              key={door._id}
              className="hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              <td className="p-3 border-t border-gray-400 dark:border-slate-500">
                {door.doorCode}
              </td>
              <td className="p-3 border-t border-gray-400 dark:border-slate-500">
                {door.roomName}
              </td>
              <td className="p-3 border-t border-gray-400 dark:border-slate-500">
                {door.location}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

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

export default AdminDoorsList;