import avatar from "../assets/avatar.png";
import logo_landing from "../assets/logo_landing.png";
import logo from "../assets/logo.png";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { LockClosedIcon, UserIcon, UserGroupIcon, UserCircleIcon, DevicePhoneMobileIcon, QrCodeIcon } from '@heroicons/react/24/outline';
import Swal from 'sweetalert2'
import { Toaster } from 'react-hot-toast';
import { Menu, X } from "lucide-react";
import axios from 'axios';

export default function TrialForm() {
  const [companyName, setCompanyName] = useState('');
  const [address, setAddress] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [registeredEmail, setRegisteredEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();  // Initialize useNavigate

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
        case 'registeredEmail':  // Updated case for registeredEmail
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
      navigate('/freetrial'); // Redirect to /free-trial after success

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
        text: `Error: ${errorMsg}`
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
        navigate('/freetrial');  // Redirect to the next page after successful validation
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
                {/* Login and Try For Free Buttons */}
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

      {/* Request Form Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Get Started Free Trial</h2>
            <p className="text-blue-200">Set up your company's secure access system today</p>
          </div>
          <label className="text-lg font-semibold mb-4">Already Requested</label>
          <form onSubmit={handleNavigate} className="space-y-6">
            <div>
              <input
                type="email"
                name="registeredEmail"
                placeholder="E-mail"
                required
                value={registeredEmail}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full p-3 rounded-lg bg-blue-800 border border-blue-700 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-gray-400"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full ${isSubmitting ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} text-white py-4 rounded-lg font-semibold transition-colors`}
            >
              {isSubmitting ? 'Submitting...' : 'Check Email'}
            </button>
          </form>
          <br></br>
          <label className="text-lg font-semibold mb-4">Make new Request</label>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Company Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="companyName"
                placeholder="Company Name"
                className="p-3 rounded-lg bg-blue-800 border border-blue-700"
                required
                value={companyName}
                onChange={handleChange}
                disabled={isSubmitting}
              />
              <input
                type="text"
                name="address"
                placeholder="Company Address"
                value={address}
                onChange={handleChange}
                className="p-3 rounded-lg bg-blue-800 border border-blue-700"
                required
                disabled={isSubmitting}
              />
            </div>

            <div className="bg-blue-800 p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4">User Details</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                  required
                  value={firstName}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                  required
                  value={lastName}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                  required
                  value={email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Demo Request Checkbox */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded text-blue-600"
              />
              <span>Request a personalized demo</span>
            </div>
            
            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full ${isSubmitting ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'} text-white py-4 rounded-lg font-semibold transition-colors`}
            >
              {isSubmitting ? 'Submitting...' : 'Request Access'}
            </button>
            
            {/* <p className="text-center text-blue-200 text-sm">
              We comply with GDPR regulations. Your data is 100% secure.
            </p> */}
          </form>
        </div>
      </section>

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
