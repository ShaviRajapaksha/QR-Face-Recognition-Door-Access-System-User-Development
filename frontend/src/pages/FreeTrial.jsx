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

const features = [
  { icon: UserIcon, title: "Face Recognition", desc: "Biometric authentication for secure entry" },  // Updated to UserIcon
  { icon: UserGroupIcon, title: "Role-Based Access", desc: "Multi-level admin controls" },
    { icon: LockClosedIcon, title: "Automated Permissions", desc: "Schedule access by time/location" },
    { icon: UserCircleIcon, title: "Easy to Use", desc: "Simple, user-friendly interface" },  // Updated to Easy to Use
    { icon: DevicePhoneMobileIcon, title: "Mobile App", desc: "Manage access remotely" },
    { icon: QrCodeIcon, title: "QR Code Access", desc: "Scan QR codes for entry" } // Updated to QR Code feature
];


 

 // Import icons

  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  

  const [openIndex, setOpenIndex] = useState(null);
  return (
      <div className="min-h-screen bg-gray-50">
      <Toaster />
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
                <li className=" border-gray-200 lg:border-0">
                  <a href="/signin" className="block py-2 pl-3 pr-4 text-gray-700 lg:p-0 hover:text-[#319dd7]">
                    Login
                  </a>
                </li>
              </ul>
            </div>
          )}
          </div>
        </nav>     
      

        <div class="min-h-screen bg-gray-100 text-gray-900 flex justify-center">
    <div class="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
        <div class="lg:w-1/2 xl:w-5/12 p-6 sm:p-12">
          
            <div class="mt-12 flex flex-col items-center">
                <h1 class="text-2xl xl:text-3xl font-extrabold">
                    Try For Free
                </h1>
                <div class="w-full flex-1 mt-8">
                    <div class="flex flex-col items-center">
                        <a href="/HomeLanding"
                            class="w-full max-w-xs font-bold shadow-sm rounded-lg py-3 bg-indigo-100 text-gray-800 flex items-center justify-center transition-all duration-300 ease-in-out focus:outline-none hover:shadow focus:shadow-sm focus:shadow-outline">
                            <span class="ml-4">
                                Try User App
                            </span>
                        </a>

                        <a href="/admin.dashboard"
                            class="w-full max-w-xs font-bold shadow-sm rounded-lg py-3 bg-indigo-100 text-gray-800 flex items-center justify-center transition-all duration-300 ease-in-out focus:outline-none hover:shadow focus:shadow-sm focus:shadow-outline mt-5">
                            <span class="ml-4">
                                Try Admin App
                            </span>
                        </a>
                    </div>

                    <div class="my-12 border-b text-center">
                        <div
                            class="leading-none px-2 inline-block text-sm text-gray-600 tracking-wide font-medium bg-white transform translate-y-1/2">
                        
                        </div>
                    </div>

                   
                </div>
            </div>
        </div>
    </div>
</div>

      {/* Footer Section */}  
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
  )
}

