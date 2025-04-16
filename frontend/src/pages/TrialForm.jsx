import avatar from "../assets/avatar.png";
import logo_landing from "../assets/logo_landing.png";
import logo from "../assets/logo.png";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LockClosedIcon, UserIcon, UserGroupIcon, UserCircleIcon, DevicePhoneMobileIcon, QrCodeIcon } from '@heroicons/react/24/outline';
import Swal from 'sweetalert2';
import { Toaster } from 'react-hot-toast';
import { Menu, X } from "lucide-react";
import axios from 'axios';

export default function TrialForm() {
  const [companyName, setCompanyName] = useState('');
  const [address, setAddress] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [registeredEmail, setRegisteredEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'

  const navigate = useNavigate();

  // Generic handleChange function
  const handleChange = (e) => {
    const { name, value } = e.target;
    switch (name) {
      case 'companyName':
        setCompanyName(value);
        break;
      case 'address':
        setAddress(value);
        break;
      case 'firstName':
        setFirstName(value);
        break;
      case 'lastName':
        setLastName(value);
        break;
      case 'email':
        setEmail(value);
        break;
      case 'registeredEmail':
        setRegisteredEmail(value);
        break;
      default:
        break;
    }
  };

  const features = [
    { icon: UserIcon, title: "Face Recognition", desc: "Biometric authentication for secure entry" },
    { icon: UserGroupIcon, title: "Role-Based Access", desc: "Multi-level admin controls" },
    { icon: LockClosedIcon, title: "Automated Permissions", desc: "Schedule access by time/location" },
    { icon: UserCircleIcon, title: "Easy to Use", desc: "Simple, user-friendly interface" },
    { icon: DevicePhoneMobileIcon, title: "Mobile App", desc: "Manage access remotely" },
    { icon: QrCodeIcon, title: "QR Code Access", desc: "Scan QR codes for entry" }
  ];

  const testimonials = [
    { text: "Reduced our security costs by 40%", author: "Tech Corp CIO" },
    { text: "Most reliable access system we've used", author: "SecureCo CTO" }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Email validation check
    const emailRegex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;
    if (!emailRegex.test(email)) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please enter a valid email address"
      });
      return;
    }

    console.log("Form submitted", { companyName, address, firstName, lastName, email });

    const data = { companyName, address, firstName, lastName, email };
    console.log("Payload being sent to backend:", data);

    setIsSubmitting(true);

    try {
      const response = await axios.post('/api/guest/create-trial-request', data, {
        headers: { 'Content-Type': 'application/json' }
      });

      console.log('Response:', response.data);
      Swal.fire({
        title: "Trial request submitted successfully!",
        icon: "success",
        draggable: true
      });
      navigate('/freetrial');

      // Reset form after successful submission
      setCompanyName('');
      setAddress('');
      setFirstName('');
      setLastName('');
      setEmail('');
      setIsSubmitting(false);
    } catch (error) {
      console.error('Error creating trial request:', error.response || error);
      const errorMsg = error.response
        ? error.response.data.error || error.response.data.message
        : 'Something went wrong!';
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `Email Address is already used, try another one.`
      });
      setIsSubmitting(false);
    }
  };

  const handleNavigate = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
  
    try {
      // Check if email exists in the database
      const response = await axios.post('/api/guest/check-email', { registeredEmail }, {
        headers: { 'Content-Type': 'application/json' },
      });
  
      // If the email exists and trial period is valid
      if (response.data.message === 'Trial period is valid') {
        Swal.fire({
          title: "Email is available!",
          icon: "success",
          text: "You can proceed with this email.",
        });
  
        // Navigate to the next page
        navigate('/freetrial');
      } else {
        // If trial has expired
        Swal.fire({
          icon: "error",
          title: "Trial period expired",
          text: "Your trial period has expired. Please contact support or sign up again.",
        });
      }
      setIsSubmitting(false);
    } catch (error) {
      console.error('Error:', error.response || error);
      const errorMsg = error.response ? error.response.data.error || error.response.data.message : 'Something went wrong!';
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `Error: ${errorMsg}`,
      });
      setIsSubmitting(false);
    }
  };
  
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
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
              <a href="/signin" className="text-[#184b81] hover:text-[#319dd7]">Login</a>
              <button className="bg-[#184b81] text-white px-4 lg:px-6 py-2 rounded-lg hover:bg-[#319dd7]" onClick={() => window.location.href = '/trialform'}>
                Try For Free
              </button>
            </div>
            {/* Hamburger Button - Mobile */}
            <button
              aria-expanded={isOpen ? 'true' : 'false'}
              className="md:hidden text-gray-700"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
          {/* Mobile Menu */}
          {isOpen && (
            <div className="items-center justify-between w-full lg:flex lg:w-auto lg:order-1" id="mobile-menu-2">
              <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                <li className="border-b border-gray-200 lg:border-0">
                  <a href="/signin" className="block py-2 pl-3 pr-4 text-gray-700 lg:p-0 hover:text-[#319dd7]">
                    Login
                  </a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </nav>     

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center py-4 px-4 sm:px-6 lg:px-8 ">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
          <div className="text-center">
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              SecurePass AI Free Trial
            </h2>
            <p className="mt-2 text-center text-sm text-gray-600">
              Access the future of secure entry management
            </p>
          </div>
          
          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button
              className={`flex-1 py-4 px-4 text-center ${activeTab === 'login' ? 'border-b-2 border-[#184b81] text-[#184b81] font-medium' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('login')}
            >
              Existing User
            </button>
            <button
              className={`flex-1 py-4 px-4 text-center ${activeTab === 'register' ? 'border-b-2 border-[#184b81] text-[#184b81] font-medium' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setActiveTab('register')}
            >
              New Registration
            </button>
          </div>
          
          {/* Login Form */}
          {activeTab === 'login' && (
            <form onSubmit={handleNavigate} className="mt-8 space-y-6">
              <div className="rounded-md shadow-sm">
                <div>
                  <label htmlFor="registeredEmail" className="sr-only">Email address</label>
                  <input
                    id="registeredEmail"
                    name="registeredEmail"
                    type="email"
                    autoComplete="email"
                    required
                    value={registeredEmail}
                    onChange={handleChange}
                    className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#184b81] focus:border-[#184b81] focus:z-10 sm:text-sm"
                    placeholder="Email address"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white ${isSubmitting ? 'bg-[#184b81] opacity-70' : 'bg-[#184b81] hover:bg-[#319dd7]'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#184b81]`}
                >
                  {isSubmitting ? 'Checking...' : 'Access Trial'}
                </button>
              </div>
            </form>
          )}
          
          {/* Register Form */}
          {activeTab === 'register' && (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="rounded-md shadow-sm space-y-4">
                <div>
                  <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Company Name</label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    required
                    value={companyName}
                    onChange={handleChange}
                    className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#184b81] focus:border-[#184b81] focus:z-10 sm:text-sm"
                    placeholder="Company Name"
                    disabled={isSubmitting}
                  />
                </div>
                
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700">Company Address</label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    required
                    value={address}
                    onChange={handleChange}
                    className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#184b81] focus:border-[#184b81] focus:z-10 sm:text-sm"
                    placeholder="Company Address"
                    disabled={isSubmitting}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={firstName}
                      onChange={handleChange}
                      className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#184b81] focus:border-[#184b81] focus:z-10 sm:text-sm"
                      placeholder="First Name"
                      disabled={isSubmitting}
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      value={lastName}
                      onChange={handleChange}
                      className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#184b81] focus:border-[#184b81] focus:z-10 sm:text-sm"
                      placeholder="Last Name"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={handleChange}
                    className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-[#184b81] focus:border-[#184b81] focus:z-10 sm:text-sm"
                    placeholder="Email Address"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white ${isSubmitting ? 'bg-[#184b81] opacity-70' : 'bg-[#184b81] hover:bg-[#319dd7]'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#184b81]`}
                >
                  {isSubmitting ? 'Registering...' : 'Register for Trial'}
                </button>
              </div>
              

            </form>
          )}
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
  );
}