import avatar from "../assets/avatar.png";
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



export default function UnLimitedFeatures() {


const [formData, setFormData] = useState({
  company: '',
  address: '',
  admins: {
    admin1: { firstName: '', lastName: '', email: '' },
    admin2: { firstName: '', lastName: '', email: '' }
  }
});
  const [isSubmitting, setIsSubmitting] = useState(false);

const features = [
  { icon: UserIcon, title: "Face Recognition", desc: "Biometric authentication for secure entry" },  // Updated to UserIcon
  { icon: UserGroupIcon, title: "Role-Based Access", desc: "Multi-level admin controls" },
    { icon: LockClosedIcon, title: "Automated Permissions", desc: "Schedule access by time/location" },
    { icon: UserCircleIcon, title: "Easy to Use", desc: "Simple, user-friendly interface" },  // Updated to Easy to Use
    { icon: DevicePhoneMobileIcon, title: "Mobile App", desc: "Manage access remotely" },
    { icon: QrCodeIcon, title: "QR Code Access", desc: "Scan QR codes for entry" } // Updated to QR Code feature
];


  const testimonials = [
    { text: "Reduced our security costs by 40%", author: "Tech Corp CIO" },
    { text: "Most reliable access system we've used", author: "SecureCo CTO" }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
  
    try {
      const response = await fetch('api/guest/create-company-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.company,
          address: formData.address,
          admins: [
            formData.admins.admin1,
            formData.admins.admin2
          ]
        }),
      });
  
      const data = await response.json(); // Add this line to parse the response
  
      if (!response.ok) {
        throw new Error(data.error || 'Submission failed');
      }
  
      // Clear form on success
      setFormData({
        company: '',
        address: '',
        admins: {
          admin1: { firstName: '', lastName: '', email: '' },
          admin2: { firstName: '', lastName: '', email: '' }
        }
      });
  
      // Success toast - now using the properly parsed data
      toast.success(data.message || 'Company request created successfully!', {
        duration: 4000,
        position: 'top-center',
        icon: '✅',
      });
  
    } catch (error) {
      // Improved error handling
      const errorMessage = error.message || 'Failed to submit request. Please try again.';
      toast.error(errorMessage, {
        duration: 4000,
        position: 'top-center',
        icon: '❌',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
                <button className="bg-[#184b81] text-white px-4 lg:px-6 py-2 rounded-lg hover:bg-[#319dd7]" onClick={() => window.location.href = '/signin'}>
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
             <h2 className="text-3xl font-bold mb-4">Get Started Unlimited Plan</h2>
             <p className="text-blue-200">Set up your company's secure access system today</p>
           </div>
          
           <form onSubmit={handleSubmit} className="space-y-6">
             {/* Company Information */}
             <div className="grid md:grid-cols-2 gap-6">
               <input
                type="text"
                placeholder="Company Name"
                className="p-3 rounded-lg bg-blue-800 border border-blue-700"
                required
                value={formData.company}
                onChange={(e) => setFormData({...formData, company: e.target.value})}
              />
              <input
                type="text"
                placeholder="Company Address"
                className="p-3 rounded-lg bg-blue-800 border border-blue-700"
                required
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              />
            </div>

            {/* Admin 1 Details */}
            <div className="bg-blue-800 p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4">Primary Admin Details</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                  required
                  value={formData.admins.admin1.firstName}
                  onChange={(e) => setFormData({
                    ...formData,
                    admins: {
                      ...formData.admins,
                      admin1: {
                        ...formData.admins.admin1,
                        firstName: e.target.value
                      }
                    }
                  })}
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                  required
                  value={formData.admins.admin1.lastName}
                  onChange={(e) => setFormData({
                    ...formData,
                    admins: {
                      ...formData.admins,
                      admin1: {
                        ...formData.admins.admin1,
                        lastName: e.target.value
                      }
                    }
                  })}
                />
                <input
                  type="email"
                  placeholder="Admin Email"
                  className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                  required
                  value={formData.admins.admin1.email}
                  onChange={(e) => setFormData({
                    ...formData,
                    admins: {
                      ...formData.admins,
                      admin1: {
                        ...formData.admins.admin1,
                        email: e.target.value
                      }
                    }
                  })}
                />
              </div>
            </div>

            {/* Admin 2 Details */}
            <div className="bg-blue-800 p-6 rounded-xl">
              <h3 className="text-lg font-semibold mb-4">Secondary Admin Details</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                  required
                  value={formData.admins.admin2.firstName}
                  onChange={(e) => setFormData({
                    ...formData,
                    admins: {
                      ...formData.admins,
                      admin2: {
                        ...formData.admins.admin2,
                        firstName: e.target.value
                      }
                    }
                  })}
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                  required
                  value={formData.admins.admin2.lastName}
                  onChange={(e) => setFormData({
                    ...formData,
                    admins: {
                      ...formData.admins,
                      admin2: {
                        ...formData.admins.admin2,
                        lastName: e.target.value
                      }
                    }
                  })}
                />
                <input
                  type="email"
                  placeholder="Admin Email"
                  className="p-3 rounded-lg bg-blue-700 border border-blue-600"
                  required
                  value={formData.admins.admin2.email}
                  onChange={(e) => setFormData({
                    ...formData,
                    admins: {
                      ...formData.admins,
                      admin2: {
                        ...formData.admins.admin2,
                        email: e.target.value
                      }
                    }
                  })}
                />
              </div>
            </div>

            
            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full ${
                isSubmitting ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
              } text-white py-4 rounded-lg font-semibold transition-colors`}
            >
              {isSubmitting ? 'Submitting...' : 'Request for Unlimited Plan'}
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


