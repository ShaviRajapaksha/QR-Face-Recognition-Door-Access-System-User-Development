import React, { useEffect, useState } from 'react';
import DoorSection from '../components-landing-admin/DoorSection';
import Header from '../components-landing-admin/Header';
import RecentAccessDoors from '../components-landing-admin/RecentAccessDoors';
import Sidebar from '../components-landing-admin/Sidebar';
import Spinner from '../components-landing-admin/Spinner';
import LandingPageHeader from "../components-landing/Header-Landing";
import FooterLanding from "../components-landing/Footer-Landing";
import logo_landing from "../assets/logo_landing.png";
import { Menu, X } from "lucide-react";

const Doors = () => {
  const [doors, setDoors] = useState([]);
  const [accessRecords, setAccessRecords] = useState([]);
  const [loading, setLoading] = useState(false); // Set to false since we're using dummy data
  const [error, setError] = useState(null);

  // Dummy data for doors
  const dummyDoors = [
    {
      _id: '1',
      doorCode: 'D101',
      roomName: 'Conference Room',
      location: 'Building A, Floor 1',
      status: 'Active',
    },
    {
      _id: '2',
      doorCode: 'D202',
      roomName: 'Server Room',
      location: 'Building B, Floor 2',
      status: 'Inactive',
    },
    {
      _id: '3',
      doorCode: 'D303',
      roomName: 'Lobby',
      location: 'Building A, Ground Floor',
      status: 'Active',
    },
    {
      _id: '4',
      doorCode: 'D404',
      roomName: 'Office 1',
      location: 'Building C, Floor 3',
      status: 'Active',
    },
    {
      _id: '5',
      doorCode: 'D505',
      roomName: 'Office 2',
      location: 'Building C, Floor 3',
      status: 'Inactive',
    },
  ];

  // Dummy data for recent access records
  const dummyAccessRecords = [
    {
      _id: '1',
      door: {
        doorCode: 'D101',
        roomName: 'Conference Room',
      },
      user: {
        firstName: 'John',
        lastName: 'Doe',
        userId: 'InSP/2023/001',
      },
      entryTime: '2023-10-01T14:30:00Z',
    },
    {
      _id: '2',
      door: {
        doorCode: 'D202',
        roomName: 'Server Room',
      },
      user: {
        firstName: 'Jane',
        lastName: 'Smith',
        userId: 'InSP/2023/002',
      },
      entryTime: '2023-10-02T09:15:00Z',
    },
    {
      _id: '3',
      door: {
        doorCode: 'D303',
        roomName: 'Lobby',
      },
      user: {
        firstName: 'Alice',
        lastName: 'Johnson',
        userId: 'InSP/2023/003',
      },
      entryTime: '2023-10-03T10:00:00Z',
    },
  ];

  useEffect(() => {
    // Simulate loading delay
    setTimeout(() => {
      setDoors(dummyDoors);
      setAccessRecords(dummyAccessRecords);
      setLoading(false);
    }, 1000); // Simulate 1 second loading time
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 mt-14 ">
    {/* Static LandingPageHeader */}
    <div className="fixed top-0 left-0 w-full z-50 mb-10">
      <LandingPageHeader />
    </div>
    <div className="flex h-full dark:bg-slate-700 mt-14">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <div className="p-6 space-y-4">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
            Door Management
          </h2>
          {loading ? (
            <Spinner />
          ) : error ? (
            <p>Error: {error}</p>
          ) : (
            <>
              <DoorSection doors={doors} setDoors={setDoors} />
              <RecentAccessDoors accessRecords={accessRecords} />
            </>
          )}
        </div>
      </div>
      </div>
      <FooterLanding />
    </div>
  );
};

export default Doors;