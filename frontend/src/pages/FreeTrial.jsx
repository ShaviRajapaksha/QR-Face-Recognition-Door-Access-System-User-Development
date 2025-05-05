import avatar from "../assets/avatar.png";
import login from "../assets-landing/login.png";
import { useNavigate } from "react-router-dom";
import logo_landing from "../assets/logo_landing.png";
import UI4 from "../assets/UI4.jpg";
import logo from "../assets/logo.png";
import { useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { BrowserRouter as Router } from 'react-router-dom';
import { LockClosedIcon, UserIcon, UserGroupIcon, ChartBarIcon, DevicePhoneMobileIcon, QrCodeIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { toast, Toaster } from 'react-hot-toast';
import { Menu, X } from "lucide-react";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";

export default function FreeTrial() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeOption, setActiveOption] = useState('user'); // 'user' or 'admin'

  const features = [
    { icon: UserIcon, title: "Face Recognition", desc: "Biometric authentication for secure entry" },
    { icon: UserGroupIcon, title: "Role-Based Access", desc: "Multi-level admin controls" },
    { icon: LockClosedIcon, title: "Automated Permissions", desc: "Schedule access by time/location" },
    { icon: UserCircleIcon, title: "Easy to Use", desc: "Simple, user-friendly interface" },
    { icon: DevicePhoneMobileIcon, title: "Mobile App", desc: "Manage access remotely" },
    { icon: QrCodeIcon, title: "QR Code Access", desc: "Scan QR codes for entry" }
  ];

  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [openIndex, setOpenIndex] = useState(null);
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Toaster />
      {/* Header - Kept as is */}
      <nav className="bg-white px-5 shadow-sm sticky top-0 z-50">
        <div className="max-w-screen-2xl mx-auto sm:px-6 lg:px-1">
          <div className="flex justify-between h-16 items-center">
            {/* Logo & Name */}
            <div className="flex items-center space-x-2">
              <a href="/" className="flex items-center space-x-2">
                <img src={logo_landing} alt="logo_landing" className="rounded-lg w-14" />
                <span className="text-2xl font-bold text-[#184b81]">SecurePass AI</span>
              </a>
            </div>

            {/* Right Side: Buttons & Mobile Menu */}
            <div className="hidden md:flex items-center space-x-10">
              <button className="text-[#184b81] hover:text-[#319dd7]">Login</button>
              <button className="bg-[#184b81] text-white px-4 lg:px-6 py-2 rounded-lg hover:bg-[#319dd7]" onClick={() => window.location.href = '/freetrial'}>
                Try For Free
              </button>
            </div>

            {/* Hamburger Button - Mobile */}
            <button className="md:hidden text-gray-700" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isOpen && (
            <div className="items-center justify-between w-full lg:flex lg:w-auto lg:order-1" id="mobile-menu-2">
              <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                {/* Login and Try For Free Buttons */}
                <li className="border-gray-200 lg:border-0">
                  <a href="/signin" className="block py-2 pl-3 pr-4 text-gray-700 lg:p-0 hover:text-[#319dd7]">
                    Login
                  </a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>     
      
      {/* Main Content - Redesigned */}
      <div className="flex-grow flex items-center justify-center bg-gradient-to-b from-gray-50 to-gray-100 py-16">
        <div className="max-w-4xl w-full mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#184b81] mb-4">Welcome to Your Free Trial</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Experience the cutting-edge security access management system. Choose an option below to begin exploring.
            </p>
          </div>
          
          {/* Options Toggle */}
          <div className="bg-white rounded-xl shadow-xl overflow-hidden mb-8">
            <div className="flex border-b">
              <button 
                onClick={() => setActiveOption('user')} 
                className={`flex-1 py-4 text-center font-medium transition-colors ${activeOption === 'user' ? 'bg-blue-50 text-[#184b81] border-b-2 border-[#184b81]' : 'text-gray-500 hover:text-[#319dd7]'}`}
              >
                <div className="flex items-center justify-center">
                  <UserIcon className="h-5 w-5 mr-2" />
                  User App
                </div>
              </button>
              <button 
                onClick={() => setActiveOption('admin')} 
                className={`flex-1 py-4 text-center font-medium transition-colors ${activeOption === 'admin' ? 'bg-blue-50 text-[#184b81] border-b-2 border-[#184b81]' : 'text-gray-500 hover:text-[#319dd7]'}`}
              >
                <div className="flex items-center justify-center">
                  <UserGroupIcon className="h-5 w-5 mr-2" />
                  Admin App
                </div>
              </button>
            </div>
            
            {/* User App Content */}
            {activeOption === 'user' && (
              <div className="p-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">User Application</h3>
                  <p className="text-gray-600">Access your secure entry points and manage your profile</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <DevicePhoneMobileIcon className="h-6 w-6 text-[#184b81] mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-800">Mobile Access</h4>
                      <p className="text-sm text-gray-600">Unlock doors directly from your smartphone with biometric verification</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <QrCodeIcon className="h-6 w-6 text-[#184b81] mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-800">QR Code Entry</h4>
                      <p className="text-sm text-gray-600">Generate temporary QR codes for quick and secure access</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 text-center">
                  <a href="/HomeLanding" className="inline-flex items-center justify-center px-6 py-3 bg-[#184b81] text-white font-medium rounded-lg hover:bg-[#319dd7] transition-colors shadow-md">
                    Try User App Now
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>
            )}
            
            {/* Admin App Content */}
            {activeOption === 'admin' && (
              <div className="p-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Admin Dashboard</h3>
                  <p className="text-gray-600">Control access, view analytics, and manage your security system</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <UserGroupIcon className="h-6 w-6 text-[#184b81] mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-800">User Management</h4>
                      <p className="text-sm text-gray-600">Add, remove, and assign access levels to all users in your organization</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <LockClosedIcon className="h-6 w-6 text-[#184b81] mt-1 mr-3 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-800">Access Control</h4>
                      <p className="text-sm text-gray-600">Set time-based restrictions and manage access permissions</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 text-center">
                  <a href="/admin.dashboard" className="inline-flex items-center justify-center px-6 py-3 bg-[#184b81] text-white font-medium rounded-lg hover:bg-[#319dd7] transition-colors shadow-md">
                    Try Admin App Now
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>
            )}
          </div>
          
          {/* <div className="text-center">
            <p className="text-sm text-gray-500">
              Need help getting started? <a href="#" className="text-[#184b81] hover:underline">View documentation</a> or <a href="#" className="text-[#184b81] hover:underline">contact support</a>
            </p>
          </div> */}
        </div>
      </div>

      {/* Footer - Kept as is */}
      <footer className="bg-[#184b81] text-white py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h4 className="text-lg font-bold mb-4">SecurePass AI</h4>
              <p>SecurePass AI is the all-in-one solution for productivity and team collaboration.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#features" className="hover:text-gray-300">Features</a></li>
                <li><a href="#pricing" className="hover:text-gray-300">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contact Us</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-gray-300">support@sltmobitel.com</a></li>
                <li><a href="#" className="hover:text-gray-300">+94 11 32321313</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-blue-400"><i className="fab fa-facebook fa-lg"></i></a>
                <a href="#" className="hover:text-blue-400"><i className="fab fa-twitter fa-lg"></i></a>
                <a href="#" className="hover:text-pink-500"><i className="fab fa-instagram fa-lg"></i></a>
              </div>
            </div>
          </div>
          <div className="text-center mt-8">
            <p>© 2025 SecurePass AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}