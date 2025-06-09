import avatar from "../assets/avatar.png";
import logo_landing from "../assets/logo_landing.png";
import UI4 from "../assets/UI4.jpg";
import logo from "../assets/logo.png";
import { useState, useEffect } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { BrowserRouter as Router } from 'react-router-dom';
import { LockClosedIcon, UserIcon, UserGroupIcon, ChartBarIcon, DevicePhoneMobileIcon, QrCodeIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { toast, Toaster } from 'react-hot-toast';
import Swal from 'sweetalert2'
import { Menu, X } from "lucide-react";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function LimitedFeatures() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [address, setAddress] = useState('');
  const [admins, setAdmins] = useState([{ firstName: '', lastName: '', email: '' }]);
  const [maxAdmins, setMaxAdmins] = useState(1); // Default value until fetched
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch max admins limit for Starter package when component mounts
    const fetchPlanLimits = async () => {
      try {
        const apiKey = import.meta.env.VITE_MARKETPLACE_API_KEY;
        if (!apiKey) {
          console.warn("API KEY is missing in environment variables");
          setMaxAdmins(4); // Default from database if API key is missing
          return;
        }

        // Fix the headers - they need to be passed as an object in the options parameter
        const headers = {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        };

        const starterResponse = await fetch('/api/guest/plan-limits/Starter', { 
          headers: headers // Properly pass headers as an object
        });
        
        if (!starterResponse.ok) {
          // Handle non-2xx responses
          const errorData = await starterResponse.json();
          console.error("API Error:", errorData);
          setMaxAdmins(4); // Default from database if API fails
          return;
        }
        
        const responseData = await starterResponse.json();
        console.log("Plan limits response:", responseData);

        if (responseData && responseData.maxAdmins) {
          setMaxAdmins(responseData.maxAdmins);
        } else {
          setMaxAdmins(4); // Default from database if response is missing expected data
        }
      } catch (error) {
        console.error('Error fetching plan limits:', error);
        // Keep the default value from database if fetch fails
        setMaxAdmins(4); 
      }
    };

    fetchPlanLimits();
  }, []);

  const handleChange = (e, index, field) => {
    const value = e.target.value;

    if (field === 'companyName') {
      setCompanyName(value);
    } else if (field === 'address') {
      setAddress(value);
    } else if (field === 'adminFirstName') {
      const updatedAdmins = [...admins];
      updatedAdmins[index].firstName = value;
      setAdmins(updatedAdmins);
    } else if (field === 'adminLastName') {
      const updatedAdmins = [...admins];
      updatedAdmins[index].lastName = value;
      setAdmins(updatedAdmins);
    } else if (field === 'adminEmail') {
      const updatedAdmins = [...admins];
      updatedAdmins[index].email = value;
      setAdmins(updatedAdmins);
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

  const handleAddAdmin = () => {
    if (admins.length < maxAdmins) {
      setAdmins([...admins, { firstName: '', lastName: '', email: '' }]);
    }
  };

  const validateAdmins = () => {
    return admins.every(admin => admin.firstName && admin.lastName && admin.email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!validateAdmins()) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "All admin fields must be filled out."
      });

      return;
    }

    const data = { name: companyName, address, admins, packageType: 'Starter' };
    console.log("Payload being sent to backend:", data);

    try {
      const apiKey = import.meta.env.VITE_MARKETPLACE_API_KEY;
      const response = await axios.post('api/guest/create-company-request', data, {
        headers: { 
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        withCredentials: true,
      });

      console.log('Response:', response.data);

      Swal.fire({
        title: "Company created successfully!",
        icon: "success",
        draggable: true
      });

      // Navigate to checkout page with package details
      navigate('/checkout', { state: { packageName: 'Starter Plan', price: 5000, companyId: response.data.companyRequest.id } });

    } catch (error) {
      console.error('Error creating company:', error.response || error);
      const errorMsg = error.response ? error.response.data.error || error.response.data.message : 'Something went wrong!';
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: `Error: ${errorMsg}`
      });

    }
    setIsSubmitting(false);
  };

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
              <a href="/signin" className="text-[#184b81] hover:text-[#319dd7]">Login</a>
              <button className="bg-[#184b81] text-white px-4 lg:px-6 py-2 rounded-lg hover:bg-[#319dd7]" onClick={() => window.location.href = '/trialform'}>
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
            <h2 className="text-3xl font-bold mb-4">Get Started Starter Plan</h2>
            <p className="text-blue-200">Set up your company's secure access system today</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Company Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                id="companyName"
                placeholder="Company Name"
                className="p-3 rounded-lg bg-blue-800 border border-blue-700"
                required
                value={companyName}
                onChange={(e) => handleChange(e, 0, 'companyName')}
              />
              <input
                type="text"
                id="address"
                placeholder="Company Address"
                value={address}
                onChange={(e) => handleChange(e, 0, 'address')}
                className="p-3 rounded-lg bg-blue-800 border border-blue-700"
                required
              />
            </div>

            {/* Admin Details */}
            {admins.map((admin, index) => (
              <div key={index} className="bg-blue-800 p-6 rounded-xl">
                <h3 className="text-lg font-semibold mb-4">Admin {index + 1} Details</h3>
                <p6 className="text-base">Provide the details of your company admins to whom you would like to grant access to the SecurePass AI Admin application.
                  Note: Please ensure that you enter valid and active email addresses.</p6>
                <div className="grid md:grid-cols-3 gap-4 my-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                    required
                    value={admin.firstName}
                    onChange={(e) => handleChange(e, index, 'adminFirstName')}
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                    required
                    value={admin.lastName}
                    onChange={(e) => handleChange(e, index, 'adminLastName')}
                  />
                  <input
                    type="email"
                    placeholder="Admin Email"
                    className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                    required
                    value={admin.email}
                    onChange={(e) => handleChange(e, index, 'adminEmail')}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={handleAddAdmin}
              className={`p-2 rounded-md mt-4 ${
                admins.length >= maxAdmins
                  ? 'bg-gray-400 text-gray-700 cursor-not-allowed' // Disabled state (gray color)
                  : 'bg-blue-500 text-white' // Active state (blue color)
              }`}
              disabled={admins.length >= maxAdmins} // Disable the button if maxAdmins limit is reached
            >
              Add More Admins ({admins.length}/{maxAdmins})
            </button>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full ${
                isSubmitting ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
              } text-white py-4 rounded-lg font-semibold transition-colors`}
            >
              {isSubmitting ? 'Submitting...' : 'Request Access'}
            </button>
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
  )
}

