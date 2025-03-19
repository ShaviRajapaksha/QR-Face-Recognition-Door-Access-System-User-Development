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
      
        <div class="max-h-lvh  bg-gray-100 text-gray-900 flex justify-center">
    <div class="max-w-screen-xl m-0 sm:m-10 bg-white shadow sm:rounded-lg flex justify-center flex-1">
        <div class="lg:w-1/2 xl:w-6/12 p-6 sm:p-12">
            <div>
            </div>
            <div class="mt-12 flex flex-col items-center">
                <h1 class="text-2xl xl:text-3xl font-extrabold">
                    Sign up
                </h1>
                <div class="w-full flex-1 mt-8">
                    <div class="flex flex-col items-center">
                        <button onClick={() => navigate('#')}
                            class="w-full max-w-xs font-bold shadow-sm rounded-lg py-3 bg-[#184b8171] text-gray-800 flex items-center justify-center transition-all duration-300 ease-in-out focus:outline-none hover:shadow focus:shadow-sm focus:shadow-outline">
                            <div class="bg-white p-2 rounded-full">
                                <svg class="w-4" viewBox="0 0 533.5 544.3">
                                    <path
                                        d="M533.5 278.4c0-18.5-1.5-37.1-4.7-55.3H272.1v104.8h147c-6.1 33.8-25.7 63.7-54.4 82.7v68h87.7c51.5-47.4 81.1-117.4 81.1-200.2z"
                                        fill="#4285f4" />
                                    <path
                                        d="M272.1 544.3c73.4 0 135.3-24.1 180.4-65.7l-87.7-68c-24.4 16.6-55.9 26-92.6 26-71 0-131.2-47.9-152.8-112.3H28.9v70.1c46.2 91.9 140.3 149.9 243.2 149.9z"
                                        fill="#34a853" />
                                    <path
                                        d="M119.3 324.3c-11.4-33.8-11.4-70.4 0-104.2V150H28.9c-38.6 76.9-38.6 167.5 0 244.4l90.4-70.1z"
                                        fill="#fbbc04" />
                                    <path
                                        d="M272.1 107.7c38.8-.6 76.3 14 104.4 40.8l77.7-77.7C405 24.6 339.7-.8 272.1 0 169.2 0 75.1 58 28.9 150l90.4 70.1c21.5-64.5 81.8-112.4 152.8-112.4z"
                                        fill="#ea4335" />
                                </svg>
                            </div>
                            <span class="ml-4">
                                Sign Up with Google
                            </span>
                        </button>
                        <button onClick={() => navigate('/HomeLanding')}
                            class="mt-5 w-full max-w-xs font-bold shadow-sm rounded-lg py-3 bg-[#184b8171] text-gray-800 flex items-center justify-center transition-all duration-300 ease-in-out focus:outline-none hover:shadow focus:shadow-sm focus:shadow-outline">
                            <span class="ml-4">
                                Try User App
                            </span>
                        </button>
                        <button onClick={() => navigate('/HomeLanding')}
                            class="mt-5 w-full max-w-xs font-bold shadow-sm rounded-lg py-3 bg-[#184b8171] text-gray-800 flex items-center justify-center transition-all duration-300 ease-in-out focus:outline-none hover:shadow focus:shadow-sm focus:shadow-outline">
                            <span class="ml-4">
                                Try Admin App
                            </span>
                        </button>

                    </div>

                    <div class="my-12 border-b text-center">
                        <div
                            class="leading-none px-2 inline-block text-sm text-gray-600 tracking-wide font-medium bg-white transform translate-y-1/2">
                            Or sign up with e-mail
                        </div>
                    </div>

                    <div class="mx-auto max-w-xs">
                        <input
                            class="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
                            type="email" placeholder="Email" />
                        <input
                            class="w-full px-8 py-4 rounded-lg font-medium bg-gray-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white mt-5"
                            type="password" placeholder="Password" />
                        <button
                            class="mt-5 tracking-wide font-semibold bg-[#184b81] text-gray-100 w-full py-4 rounded-lg hover:bg-[#319dd7] transition-all duration-300 ease-in-out flex items-center justify-center focus:shadow-outline focus:outline-none">
                            <svg class="w-6 h-6 -ml-2" fill="none" stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                                <circle cx="8.5" cy="7" r="4" />
                                <path d="M20 8v6M23 11h-6" />
                            </svg>
                            <span class="ml-3">
                                Sign Up
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
          
        <img src={login} alt="login" className="rounded-3xl w-136 px-5 py-5 hidden md:block" />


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

