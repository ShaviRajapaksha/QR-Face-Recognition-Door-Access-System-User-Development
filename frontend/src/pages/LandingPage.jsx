import avatar from "../assets/avatar.png";
import logo_landing from "../assets/logo_landing.png";
import UI4 from "../assets/UI4.jpg";
import logo from "../assets/logo.png";
import { useState, useEffect } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { BrowserRouter as Router } from 'react-router-dom';
import { LockClosedIcon, UserIcon, UserGroupIcon, ChartBarIcon, DevicePhoneMobileIcon, QrCodeIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { toast, Toaster } from 'react-hot-toast';
import { Menu, X } from "lucide-react";
import { Link as ScrollLink, animateScroll as scroll } from "react-scroll";
import img1 from "../assets/Our Group/Chathura_Dissanayake.jpg";
import img2 from "../assets/Our Group/Yoosuf_Aathil.jpg";
import img3 from "../assets/Our Group/Shavindu_Rajapaksha.jpg";
import img4 from "../assets/Our Group/Mohamed_Afraar.jpg";
import img5 from "../assets/Our Group/Rashmi_Kavindya.jpeg";
import img6 from "../assets/Our Group/Malisha_Sandeep.jpeg";
import img7 from "../assets/Our Group/Supipi_Jayasinghe.jpeg";
import img8 from "../assets/Our Group/Ravindu_Rashmika.png"
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "@asgardeo/auth-react";

export default function LandingPage() {
  const navigate = useNavigate();

const { state, signIn, signOut, getDecodedIDToken } = useAuthContext();
  useEffect(() => {
    // If user is already authenticated, navigate to dashboard
    if (state?.isAuthenticated) {
      navigate("/home");
    }
  }, [state?.isAuthenticated, navigate]);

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
  
  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqData = [
    {
      question: "What is SecurePass AI?",
      answer:
        "SecurePass AI is an innovative QR and Face Recognition-based room access solution that enables businesses to manage entry to rooms and facilities securely and efficiently. It eliminates the need for physical keycards by allowing users to unlock doors using their mobile devices.",
    },
    {
      question: "How does SecurePass AI work?",
      answer:
        "SecurePass AI combines QR code scanning and facial recognition for identity verification. A user scans a unique QR code at the door using their mobile device, and the system then verifies their face using AI-powered facial recognition before granting access.",
    },
    {
      question: "Is SecurePass AI compatible with all smartphones?",
      answer:
        "Yes, SecurePass AI is designed to work with both Android and iOS devices. Users can access the system through a web-based platform.",
    },
    {
      question: "Can SecurePass AI be used for multiple doors and locations?",
      answer:
        "Yes! SecurePass AI supports multi-door and multi-location access, making it an ideal solution for businesses with multiple facilities.",
    },
    {
      question: "Can SecurePass AI work offline?",
      answer:
        "No, SecurePass AI requires an active internet connection to function. Since it relies on cloud-based authentication, real-time QR code verification, and AI-driven facial recognition, an internet connection is essential for secure and efficient access management.",
    },
    {
      question: "How does SecurePass AI help businesses in Sri Lanka?",
      answer:
        "As part of SLT’s mission to empower businesses, SecurePass AI enhances workplace security, improves efficiency, and promotes digital transformation by eliminating traditional access methods.",
    },
    {
      question: "How can I get SecurePass AI for my business?",
      answer:
        "You can start with our Try For Free package to experience SecurePass AI. If you're satisfied, you can upgrade to a paid plan that best fits your needs.",
    },
  ];

  const [planLimits, setPlanLimits] = useState({
    starter: { maxAdmins: 0, maxDoors: 0, maxUsers: 0 },
    essential: { maxAdmins: 0, maxDoors: 0, maxUsers: 0 },
    premium: { maxAdmins: 0, maxDoors: 0, maxUsers: 0 }
  });

  useEffect(() => {
    const fetchPlanLimits = async () => {
      try {
        // Use import.meta.env instead of process.env
        const apiKey = import.meta.env.VITE_MARKETPLACE_API_KEY;
        
        if (!apiKey) {
          console.warn('API KEY is missing in environment variables. Using default plan limits.');
          return; // Keep the default values if apiKey is missing
        }

        const headers = {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        };

        const starterResponse = await fetch('/api/guest/plan-limits/Starter', { headers });
        const essentialResponse = await fetch('/api/guest/plan-limits/Essential', { headers });
        const premiumResponse = await fetch('/api/guest/plan-limits/Premium', { headers });
        
        const starterData = await starterResponse.json();
        const essentialData = await essentialResponse.json();
        const premiumData = await premiumResponse.json();
        
        setPlanLimits({
          starter: { 
            maxAdmins: starterData.maxAdmins, 
            maxDoors: starterData.maxDoors,
            maxUsers: starterData.maxUsers
          },
          essential: { 
            maxAdmins: essentialData.maxAdmins, 
            maxDoors: essentialData.maxDoors,
            maxUsers: essentialData.maxUsers
          },
          premium: { 
            maxAdmins: premiumData.maxAdmins, 
            maxDoors: premiumData.maxDoors,
            maxUsers: premiumData.maxUsers 
          }
        });
      } catch (error) {
        console.error('Error fetching plan limits:', error);
      }
    };
    
    fetchPlanLimits();
  }, []);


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

              {/* Navigation Links - Desktop */}
              <div className="hidden md:flex flex-1 justify-center space-x-10">
                {["home", "features", "pricing", "About Us", "Our Team", "FAQ"].map((section) => (
                  <ScrollLink
                    key={section}
                    to={section}
                    smooth={true}
                    duration={700}
                    spy={true}
                    offset={-70} // Adjust to match sticky navbar height
                    className={`text-gray-700 cursor-pointer hover:text-[#319dd7] whitespace-nowrap ${
                      activeSection === `#${section}` ? "text-[#184b81] font-semibold" : ""
                    }`}
                    onClick={() => setActiveSection(`#${section}`)}
                  >
                    {section.charAt(0).toUpperCase() + section.slice(1)}
                  </ScrollLink>
                ))}
              </div>

              {/* Right Side: Buttons & Mobile Menu */}
              <div className="hidden md:flex items-center space-x-10">
                <button className="text-[#184b81] hover:text-[#319dd7]" onClick={() => signIn()}>Login</button>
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
                {["home", "features", "pricing", "About Us", "Our Team", "FAQ"].map((section) => (
                  <li key={section} className="border-b border-gray-200 lg:border-0">
                    <ScrollLink
                      to={section}
                      smooth={true}
                      duration={700}
                      spy={true}
                      offset={-70} // Adjust to match sticky navbar height
                      className={`block py-2 pl-3 pr-4 rounded lg:p-0 ${
                        activeSection === `#${section}` ? "bg-[#184b81] text-white" : "text-gray-700 hover:text-[#319dd7]"
                      }`}
                      onClick={() => {
                        setActiveSection(`#${section}`);
                        setIsOpen(false); // Close the mobile menu after clicking a link
                      }}
                    >
                      {section.charAt(0).toUpperCase() + section.slice(1)}
                    </ScrollLink>
                  </li>
                ))}

                {/* Login and Try For Free Buttons */}
                <li className="border-gray-200 lg:border-0">
                  <button href="/signin" className="block py-2 pl-3 pr-4 text-gray-700 lg:p-0 hover:text-[#319dd7]" onClick={() => window.location.href = '/signin'}>
                    Login
                  </button>
                </li>
              </ul>
            </div>
          )}
          </div>
        </nav>         

       {/* Hero Section */}
       <section id="home">
        <div 
          className="flex flex-1 w-full flex-col items-center justify-center text-center px-4 py-20 bg-sky-200">

          {/* Main Heading */}
          <h1 className="mx-auto max-w-4xl font-display text-4xl sm:text-7xl font-bold tracking-normal 
                        text-white-300 leading-tight px-4">
            Modernize Door Access with  
            <br className="block sm:hidden" /> {/* Forces new line on mobile */}
            <span className="relative block sm:inline text-[#184b81] ">
              <svg aria-hidden="true" viewBox="0 0 418 42" 
                  className="absolute top-2/3 left-0 h-[0.58em] w-full fill-[#319dd7]" 
                  preserveAspectRatio="none">
                <path d="M203.371.916c-26.013-2.078-76.686 1.963-124.73 9.946L67.3 12.749C35.421 18.062 18.2 21.766 6.004 25.934 1.244 27.561.828 27.778.874 28.61c.07 1.214.828 1.121 9.595-1.176 9.072-2.377 17.15-3.92 39.246-7.496C123.565 7.986 157.869 4.492 195.942 5.046c7.461.108 19.25 1.696 19.17 2.582-.107 1.183-7.874 4.31-25.75 10.366-21.992 7.45-35.43 12.534-36.701 13.884-2.173 2.308-.202 4.407 4.442 4.734 2.654.187 3.263.157 15.593-.780 35.401-2.686 57.944-3.488 88.365-3.143 46.327.526 75.721 2.23 130.788 7.584 19.787 1.924 20.814 1.98 24.557 1.332l.066-.011c1.201-.203 1.53-1.825.399-2.335-2.911-1.31-4.893-1.604-22.048-3.261-57.509-5.556-87.871-7.36-132.059-7.842-23.239-.254-33.617-.116-50.627.674-11.629.540-42.371 2.494-46.696 2.967-2.359.259 8.133-3.625 26.504-9.810 23.239-7.825 27.934-10.149 28.304-14.005 .417-4.348-3.529-6-16.878-7.066Z"></path>
              </svg>
              <span className="relative">SecurePass AI</span>
            </span>
          </h1>

          {/* Subheading */}
          <h2 className="mx-auto mt-5 max-w-5xl text-lg text-center sm:text-center px-5 mb-5 py-5">
            Our advanced QR and Face Recognition technology offers a streamlined, contactless solution for door entry management. Enjoy enhanced security and convenience with a smart, efficient system that grants access instantly, ensuring peace of mind for your property or business.
          </h2>

          {/* Video Section */}
          <div className="relative mx-auto mt-4 md:mt-8 w-full max-w-6xl">
            <video 
              autoPlay
              muted
              loop
              playsInline
              className="rounded-lg w-full h-auto"
            >
              <source src="/videos/sltvideo.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>



       {/* Main Section */}
       <section className="pt-5 md:pt-10 px-5 mt-5">
        <div className="container mx-auto lg:flex lg:items-center">
          {/* Left Content - Vertically Centered */}
          <div className="text-center lg:text-left lg:w-2/5">
          <h1 className="text-3xl lg:text-3xl xl:text-6xl font-bold leading-none">
            User-Friendly Interface with Dark Mode for a Better Experience
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-lg text-center sm:text-left text-gray-500 px-5 mb-5">
            Explore our intuitive user interface that simplifies door entry management. Enjoy effortless setup and smooth operation for both administrators and users.
          </p>

            <div className="hidden md:flex items-center justify-center gap-6 mb-5">
            <a className="text-gray-700 hover:text-[#184b81]" aria-label="Visit TrendyMinds LinkedIn" href="" target="_blank">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="h-8">
                    <path fill="currentColor"
                        d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z">
                    </path>
                </svg>
            </a>
            <a className="text-gray-700 hover:text-[#184b81]" aria-label="Visit TrendyMinds YouTube" href="" target="_blank">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" className="h-8">
                    <path fill="currentColor"
                        d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z">
                    </path>
                </svg>
            </a>
            <a className="text-gray-700 hover:text-[#184b81]" aria-label="Visit TrendyMinds Facebook" href="" target="_blank">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" className="h-8">
                    <path fill="currentColor"
                        d="m279.14 288 14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z">
                    </path>
                </svg>
            </a>
            <a class="text-gray-700 hover:text-[#184b81]" aria-label="Visit TrendyMinds Instagram" href="" target="_blank">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="h-8">
                    <path fill="currentColor"
                        d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6-7.8 34.7-22.9 42.6-42.6 11.7-29.5-9-99.5-9-132.1s2.7-102.7-9-132.1z">
                    </path>
                </svg>
            </a>
            <a className="text-gray-700 hover:text-[#184b81]" aria-label="Visit TrendyMinds Twitter" href="" target="_blank">
                <svg className="h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                    <path fill="currentColor"
                        d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z">
                    </path>
                </svg>
            </a>
        </div>
                  </div>

          {/* Right Image */}
          <div className=" lg:w-3/5">
          <img 
              src={UI4} 
              alt="UI4" 
              className="rounded-lg shadow-xl object-cover w-full" 
            />
          </div>
        </div>
      </section>




        {/* <section className="text-gray-700 body-font border-t border-gray-200">
          <div className="flex flex-col items-center leading-7 text-center text-gray-900 border-0 border-gray-200 mt-10">
            <h2 id="team" className="box-border m-0 text-3xl font-semibold leading-tight tracking-tight text-black border-solid sm:text-4xl md:text-5xl">
              About Us
            </h2>
          </div> */}


       {/* Features Section */}
       <section id="features" className="text-gray-700 body-font border-t border-gray-200 mt-10 px-5">
          <div className="max-w-5xl mx-auto mt-5 ">
          <div className="flex flex-col items-center leading-7 text-center text-gray-900 border-0 border-gray-200 mb-12">
            <h2 id="features"
                className="box-border m-0 text-3xl font-semibold leading-tight tracking-tight text-black border-solid sm:text-4xl md:text-5xl mt-5">
                Enterprise Grade Features
            </h2>
        </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <feature.icon className="h-12 w-12 text-[#184b81] mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

       {/* Banner Section */}
        <section class="container mx-auto my-20 px-5 py-24 bg-[#184b81] lg:rounded-lg sm:rounded-none text-center text-white">
            <h3 className="text-5xl font-semibold">Ready to grow your business?</h3>
            <p className="mt-8 text-xl font-light">Streamline operations and boost efficiency with easy-to-use solutions.
            </p>
            <p className="mt-8">
            <button type="button" 
            className="py-5 px-16 text-lg bg-[#267cae] hover:bg-[#319dd7] rounded-lg text-white" onClick={() => window.location.href = '/trialform'}>
              Register for Free Version
            </button>
            </p>
        </section>  



       {/* Price Section */}
       <section id="pricing">
        <div className="sm:flex sm:flex-col sm:align-center px-5">
        <div className="flex flex-col items-center leading-7 text-center text-gray-900 border-0 border-gray-200">
            <h2 id="pricing"
                className="box-border m-0 text-3xl font-semibold leading-tight tracking-tight text-black border-solid sm:text-4xl md:text-5xl">
                Simple, Transparent Pricing
            </h2>
            <p className="box-border mt-2 text-xl text-gray-900 border-solid sm:text-2xl">
            </p>
        </div>
        <div
                className="mt-12 space-y-3 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-3 sm:gap-6 md:max-w-5xl md:mx-auto xl:grid-cols-3">
                <div className="border border-slate-200 rounded-lg shadow-sm divide-y divide-slate-200">
                    <div className="p-6">
                        <h2 className="text-xl leading-6 font-bold text-slate-900">Starter Plan</h2>
                        <p className="mt-2 text-base text-slate-700 leading-tight">Ideal for small businesses, offering an affordable monthly payment plan with limited features.</p>
                        <p className="mt-8">
                            <span className="text-4xl font-bold text-slate-900 tracking-tighter">5,000 LKR</span>

                            <span className="text-base font-medium text-slate-500"> /mo</span>
                        </p><a href="/limitedfeatures"
                            className="mt-8 block w-full bg-[#184b81] hover:bg-[#319dd7] rounded-md py-2 text-sm font-semibold text-white text-center">Register Now</a>
                    </div>
                    <div className="pt-6 pb-8 px-6">
                        <h3 className="text-sm font-bold text-slate-900 tracking-wide uppercase">What's included</h3>
                        <ul role="list" className="mt-4 space-y-3">
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">Limited features</span>
                            </li>
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">Maximum admin creation limited to {planLimits.starter.maxAdmins}</span>
                            </li>
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">Maximum door creation limited to {planLimits.starter.maxDoors}</span>
                            </li>
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">Maximum user creation limited to {planLimits.starter.maxUsers}</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border border-slate-200 rounded-lg shadow-sm divide-y divide-slate-200">
                    <div className="p-6">
                        <h2 className="text-xl leading-6 font-bold text-slate-900">Essential Plan </h2>
                        <p className="mt-2 text-base text-slate-700 leading-tight">Ideal for medium-sized businesses, offering an affordable monthly payment.</p>
                        <p className="mt-8">
                            <span className="text-4xl font-bold text-slate-900 tracking-tighter">8,000 LKR</span>

                            <span className="text-base font-medium text-slate-500">/mo</span>
                        </p><a href="/unlimitedfeatures"
                            className="mt-8 block w-full bg-[#184b81] hover:bg-[#319dd7] rounded-md py-2 text-sm font-semibold text-white text-center">Register now</a>
                    </div>
                    <div className="pt-6 pb-8 px-6">
                        <h3 className="text-sm font-bold text-slate-900 tracking-wide uppercase">What's included</h3>
                        <ul role="list" className="mt-4 space-y-3">
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">All free features</span>
                            </li>
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">
                                    {`Maximum ${planLimits.essential.maxAdmins}`} admins
                                </span>
                            </li>
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">
                                    {`Maximum ${planLimits.essential.maxDoors}`} doors
                                </span>
                            </li>
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">
                                    {`Maximum ${planLimits.essential.maxUsers}`} users
                                </span>
                            </li>
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">Real-time analytics</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border border-slate-200 rounded-lg shadow-sm divide-y divide-slate-200">
                    <div className="p-6">
                        <h2 className="text-xl leading-6 font-bold text-slate-900">Premium Plan</h2>
                        <p className="mt-2 text-base text-slate-700 leading-tight">More suitable for large enterprises, offering unlimited features with an annual payment plan.</p>
                        <p className="mt-8">
                            <span className="text-4xl font-bold text-slate-900 tracking-tighter">80,000 LKR</span>

                            <span className="text-base font-medium text-slate-500">/yr</span>
                        </p><a href="/unlimited365features"
                            className="mt-8 block w-full bg-[#184b81] hover:bg-[#319dd7] rounded-md py-2 text-sm font-semibold text-white text-center">Register now</a>
                    </div>
                    <div className="pt-6 pb-8 px-6">
                        <h3 className="text-sm font-bold text-slate-900 tracking-wide uppercase">What's included</h3>
                        <ul role="list" className="mt-4 space-y-3">
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">All Standard features</span>
                            </li>
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">Unlimited admins</span>
                            </li>
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">Unlimited Doors</span>
                            </li>
                            <li className="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span className="text-base text-slate-700">Real-time analytics</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        </section>

        {/* AboutUs Section */}
        <section id="About Us" className="pt-10 px-5 md:pt-10 ">
          <div className="flex flex-col items-center leading-7 text-center text-gray-900 border-0 border-gray-200 ">
            <h2 id="team" className="box-border m-0 text-3xl font-semibold leading-tight tracking-tight text-black border-solid sm:text-4xl md:text-5xl mb-10">
              About Us
            </h2>
          </div>
          <div className="container mx-auto px-1 lg:flex lg:items-center">
            <div className="px-4 lg:w-1/3 flex items-center justify-center">
              <img src={logo} alt="logo" className="rounded-2xl w-full max-w-xs sm:max-w-sm md:max-w-md" />
            </div>
            <div className="text-center lg:text-left lg:w-2/3">
              <p className="text-base text-slate-700 text-justify">
                Welcome to <span className="font-semibold">SecurePass AI</span>, an innovative room access solution designed to simplify and modernize access management for enterprises and companies. Say goodbye to the hassle of physical keycards. With our system, users can unlock doors using their mobile devices by scanning a QR code and verifying their identity through facial recognition.
              </p>
              <p className="text-base text-slate-700 text-justify mt-4">
                As part of SLT's mission to empower Sri Lankan businesses, SecurePass AI offers an advanced and seamless way to manage access to rooms and facilities, ensuring enhanced security, ease of use, and improved workflows.
              </p>
              <h2 className="text-lg font-semibold text-gray-800 mb-3 mt-5">Our Mission</h2>
              <p className="text-base text-slate-700 text-justify">
                To revolutionize room access management by providing businesses with a hassle-free, efficient, and modern solution that promotes smooth workflows and eliminates the need for physical tools.
              </p>
              <h2 className="text-lg font-semibold text-gray-800 mb-3 mt-5">Our Vision</h2>
              <p className="text-base text-slate-700 text-justify">
                Our vision is to deliver a secure, user-friendly, and efficient room access system that simplifies access management for enterprises. By integrating QR code and facial recognition technology, we aim to help Sri Lankan businesses enhance workplace security, streamline daily operations, and transition to a more modern and digital approach, reducing the dependence on physical tools.
              </p>
            </div>
          </div>
        </section>


        {/* Team Section */}  
        <section id="Our Team" className="text-gray-700 body-font border-t border-gray-200 px-5 mt-10 mb-10">
          <div className="container py-10 mx-auto">
            <div className="flex flex-col text-center w-full mb-10">
              <div className="flex flex-col items-center leading-7 text-center text-gray-900 border-0 border-gray-200">
                <h2 id="team" className="box-border m-0 text-3xl font-semibold leading-tight tracking-tight text-black border-solid sm:text-4xl md:text-5xl">
                  Meet Our Team
                </h2>
              </div>
              {/* Optional description */}
              {/* <p class="lg:w-2/3 mx-auto leading-relaxed text-base text-justify">
                Our team is composed of dedicated professionals committed to delivering innovative and secure access solutions. 
                With expertise in AI, Devops, Quality Assurance, and software development, we strive to enhance workplace security and streamline access management for businesses of all sizes.
              </p> */}
            </div>
            <div className="flex flex-wrap -m-2 justify-center">

              <div className="p-2 lg:w-1/3 md:w-1/2 w-full">
                <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                <img src={img1} alt="Profile" className="w-14 h-14 object-cover rounded-full" />
                  <div className="flex-grow">
                  <a href="https://www.linkedin.com/in/chathura-dissanayake/" target="_blank" rel="noopener noreferrer">
                    <h2 className="text-gray-900 title-font font-medium px-4">Chathura Dissanayake</h2>
                  </a>
                    <p className="text-gray-500 px-4">UI/UX Designer, Full Stack Developer, DevOps</p>
                  </div>
                </div>
              </div>
              <div className="p-2 lg:w-1/3 md:w-1/2 w-full">
                <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                  <img src={img3} className="w-14 h-14 object-cover rounded-full" />
                  <div className="flex-grow">
                  <a href="http://www.linkedin.com/in/shavindu-rajapaksha-953007223" target="_blank" rel="noopener noreferrer">
                  <h2 className="text-gray-900 title-font font-medium px-4 cursor-pointer">
                    Shavindu Rajapaksha
                  </h2>
                </a>
                    <p className="text-gray-500 px-4">UI/UX Designer, Full Stack Developer, DevOps, QA Tester</p>
                  </div>
                </div>
              </div>
              <div className="p-2 lg:w-1/3 md:w-1/2 w-full">
                <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                  <img src={img2} className="w-14 h-14 object-cover rounded-full" />
                  <div className="flex-grow">
                  <a href="https://www.linkedin.com/in/yoosuf-aathil/" target="_blank" rel="noopener noreferrer">
                    <h2 className="text-gray-900 title-font font-medium px-4">Yoosuf Aathil</h2>
                    </a>
                    <p className="text-gray-500 px-4">UI/UX Designer, Full Stack Developer</p>
                  </div>
                </div>
              </div>
              <div className="p-2 lg:w-1/3 md:w-1/2 w-full">
                <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                  <img src={img4} className="w-14 h-14 object-cover rounded-full" />
                  <div className="flex-grow">
                  <a href="https://www.linkedin.com/in/mohamed-afraar/" target="_blank" rel="noopener noreferrer">
                    <h2 className="text-gray-900 title-font font-medium px-4">Mohamed Afraar</h2>
                    </a>
                    <p className="text-gray-500 px-4">UI/UX Designer, Frontend Developer, QA Tester</p>
                  </div>
                </div>
              </div>
              <div className="p-2 lg:w-1/3 md:w-1/2 w-full">
                <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                  <img src={avatar} className="w-14 h-14 object-cover rounded-full" />
                  <div className="flex-grow">
                  <a href="https://www.linkedin.com/in/ravindukarunarathne/" target="_blank" rel="noopener noreferrer">
                    <h2 className="text-gray-900 title-font font-medium px-4">Ravindu Rashmika</h2>
                    </a>
                    <p className="text-gray-500 px-4">Full Stack Developer, QA Tester</p>
                  </div>
                </div>
              </div>
              <div className="p-2 lg:w-1/3 md:w-1/2 w-full">
                <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                  <img src={img6} className="w-14 h-14 object-cover rounded-full" />
                  <div className="flex-grow">
                  <a href="" target="_blank" rel="noopener noreferrer">
                    <h2 className="text-gray-900 title-font font-medium px-4">Malisha Sandeep</h2>
                    </a>
                    <p className="text-gray-500 px-4">Full Stack Developer</p>
                  </div>
                </div>
              </div>
              <div className="p-2 lg:w-1/3 md:w-1/2 w-full">
                <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                  <img src={img5} className="w-14 h-14 object-cover rounded-full" />
                  <div className="flex-grow">
                  <a href="https://lk.linkedin.com/in/rashmi-kavindya-8a8a4225b" target="_blank" rel="noopener noreferrer">
                    <h2 className="text-gray-900 title-font font-medium px-4">Rashmi Kavindya</h2>
                    </a>
                    <p className="text-gray-500 px-4">DevOps</p>
                  </div>
                </div>
              </div>
              <div className="p-2 lg:w-1/3 md:w-1/2 w-full">
                <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                  <img src={img7} className="w-14 h-14 object-cover rounded-full" />
                  <div className="flex-grow">
                  <a href="" target="_blank" rel="noopener noreferrer">
                  <h2 className="text-gray-900 title-font font-medium px-4">Supipi Jayasinghe</h2>
                  </a>
                    <p className="text-gray-500 px-4">QA Tester</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="FAQ" className="px-5 md:pt-10 mb-10 border-t border-gray-200 py-5">
        <div className="container mx-auto">
            <div className="flex flex-col text-center w-full mb-10">
              <div className="flex flex-col items-center leading-7 text-center text-gray-900 border-0 border-gray-200">
                <h2 id="team" className="box-border m-0 text-3xl font-semibold leading-tight tracking-tight text-black border-solid sm:text-4xl md:text-5xl">
                Frequently Asked Questions
                </h2>
              </div>
              </div>
              <ul className="basis-1/2">
                {faqData.map((faq, index) => (
                  <li key={index}>
                    <button
                      className="relative flex gap-2 items-center w-full py-5 text-base font-semibold text-left border-t md:text-lg border-base-content/10"
                      aria-expanded={openIndex === index}
                      onClick={() => toggleFAQ(index)}
                    >
                      <span className="flex-1 text-base-content">{faq.question}</span>
                      <svg
                        className={`flex-shrink-0 w-4 h-4 ml-auto fill-current transform transition-transform duration-200 ${
                          openIndex === index ? "rotate-0" : ""
                        }`}
                        viewBox="0 0 16 16"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* Horizontal line (always visible) */}
                        <rect y="7" width="16" height="2" rx="1" />
                        {/* Vertical line (visible only when FAQ is closed) */}
                        <rect
                          x="7"
                          width="2"
                          height="16"
                          rx="1"
                          className={`transition-opacity duration-200 ${
                            openIndex === index ? "opacity-0" : "opacity-100"
                          }`}
                        />
                      </svg>
                    </button>
                    <div
                      className={`transition-all duration-300 ease-in-out overflow-hidden ${
                        openIndex === index ? "max-h-[500px]" : "max-h-0"
                      }`}
                    >
                      <div className="pb-5 leading-relaxed">
                        <div className="space-y-2 leading-relaxed">{faq.answer}</div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <center>
              <a href="https://documenter.getpostman.com/view/33836712/2sB2x5JYZH" target="_blank" rel="noopener noreferrer">
                API Documentation
              </a>
            </center>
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













