import avatar from "../assets/avatar.png";
import logo_landing from "../assets/logo_landing.png";
import UI4 from "../assets/UI4.png";
import logo from "../assets/logo.png";
import { useState } from 'react';
import { HashLink as Link } from 'react-router-hash-link';
import { BrowserRouter as Router } from 'react-router-dom';
import { LockClosedIcon, UserIcon, UserGroupIcon, ChartBarIcon, DevicePhoneMobileIcon, QrCodeIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { toast, Toaster } from 'react-hot-toast';

export default function App() {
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

  return (


      <div className="min-h-screen bg-gray-50">
      <Toaster />
        {/* Header */}
        <nav className="bg-white px-5 shadow-sm sticky top-0 z-50 ">
  <div className="max-w-screen-2xl mx-auto sm:px-6 lg:px-1">
    <div className="flex justify-between h-16 items-center">
      <div className="flex-shrink-0 flex items-center mx-auto sm:mx-0">
        <a href="/" className="flex items-center space-x-2">
          <img src={logo_landing} alt="logo_landing" className="rounded-lg w-14" />
          <span className="text-2xl font-bold text-[#184b81]">SecurePass AI</span>
        </a>
      </div>
      
      {/* Navigation Links & Button - Hidden on Mobile, Visible on md+ */}
      <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
        <Link to="#home" className="text-gray-700 hover:text-[#184b81] whitespace-nowrap">Home</Link>
        <Link to="#features" className="text-gray-700 hover:text-[#184b81] whitespace-nowrap">Features</Link>
        <Link to="#pricing" className="text-gray-700 hover:text-[#184b81] whitespace-nowrap">Pricing</Link>
        <Link to="#about" className="text-gray-700 hover:text-[#184b81] whitespace-nowrap">About Us</Link>
        <Link to="#ourteam" className="text-gray-700 hover:text-[#184b81] whitespace-nowrap">Our Team</Link>
        <button className="bg-[#184b81] text-white px-4 lg:px-6 py-2 rounded-lg hover:bg-[#133a66] whitespace-nowrap" onClick={() => window.location.href = '/signin'}>
          Log in
        </button>
      </div>
    </div>
  </div>
</nav>

       {/* Hero Section */}
       <section id="home">
        <div 
            className="flex flex-1 w-full flex-col items-center justify-center text-center px-4 py-20 bg-gradient-to-r from-green-50/50 via-teal-50 to-green-50/50 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800">
          
            <h1
              className="mx-auto max-w-4xl font-display text-5xl font-bold tracking-normal text-white-300 dark:text-gray-300 sm:text-7xl">
              Modernize Door Access with 
              {/* <span class="relative whitespace-nowrap text-white-600 dark:text-gray-300">Operations</span> */}
              <span className="relative whitespace-nowrap text-[#184b81] dark:text-[#184b81]/80">
              <svg aria-hidden="true" viewBox="0 0 418 42" class="absolute top-2/3 left-0 h-[0.58em] w-full fill-[#319dd7] dark:fill-[#319dd7]/60" preserveAspectRatio="none">
                  <path d="M203.371.916c-26.013-2.078-76.686 1.963-124.73 9.946L67.3 12.749C35.421 18.062 18.2 21.766 6.004 25.934 1.244 27.561.828 27.778.874 28.61c.07 1.214.828 1.121 9.595-1.176 9.072-2.377 17.15-3.92 39.246-7.496C123.565 7.986 157.869 4.492 195.942 5.046c7.461.108 19.25 1.696 19.17 2.582-.107 1.183-7.874 4.31-25.75 10.366-21.992 7.45-35.43 12.534-36.701 13.884-2.173 2.308-.202 4.407 4.442 4.734 2.654.187 3.263.157 15.593-.780 35.401-2.686 57.944-3.488 88.365-3.143 46.327.526 75.721 2.23 130.788 7.584 19.787 1.924 20.814 1.98 24.557 1.332l.066-.011c1.201-.203 1.53-1.825.399-2.335-2.911-1.31-4.893-1.604-22.048-3.261-57.509-5.556-87.871-7.36-132.059-7.842-23.239-.254-33.617-.116-50.627.674-11.629.540-42.371 2.494-46.696 2.967-2.359.259 8.133-3.625 26.504-9.810 23.239-7.825 27.934-10.149 28.304-14.005 .417-4.348-3.529-6-16.878-7.066Z"></path>
                </svg>
                <span className="relative"> SecurePass AI</span>
              </span>
            </h1>
            <h2 className="mx-auto mt-12 max-w-5xl sm:text-white-400 text-white-500 dark:text-gray-300 leading-7 text-justify text-lg">
            Our advanced QR and Face Recognition technology offers a streamlined, contactless solution for door entry management. Enjoy enhanced security and convenience with a smart, efficient system that grants access instantly, ensuring peace of mind for your property or business.
            </h2>

        <div class="relative mx-auto mt-4 md:mt-8">
            <div class="lg:max-w-6xl lg:mx-auto">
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
    </div>
    </section>


       {/* Main Section */}
       <section className="pt-20 md:pt-10 px-5">
        <div className="container mx-auto px-1 lg:flex lg:items-center">
          {/* Left Content - Vertically Centered */}
          <div className="text-center lg:text-left lg:w-2/5">
          <h1 className="text-4xl lg:text-3xl xl:text-6xl font-bold leading-none">
            User-Friendly Interface with Dark Mode for a Better Experience
          </h1>

            <p className="mx-auto mt-5 max-w-xl text-lg text-justify text-gray-500 dark:text-gray-300">
              Explore our intuitive user interface that simplifies door entry management. With easy navigation and quick access control, managing security has never been easier. Enjoy effortless setup and smooth operation for both administrators and users.
            </p>
            <div class="flex items-center justify-center gap-6 mt-10 mb-5">
              <a class="text-gray-700 hover:text-[#184b81]" aria-label="Visit TrendyMinds LinkedIn" href="" target="_blank"><svg
                      xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="h-8">
                      <path fill="currentColor"
                          d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z">
                      </path>
                  </svg>
              </a>
              <a class="text-gray-700 hover:text-[#184b81]" aria-label="Visit TrendyMinds YouTube" href="" target="_blank"><svg
                      xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" class="h-8">
                      <path fill="currentColor"
                          d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z">
                      </path>
                  </svg>
              </a>
              <a class="text-gray-700 hover:text-[#184b81]" aria-label="Visit TrendyMinds Facebook" href="" target="_blank"><svg
                      xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" class="h-8">
                      <path fill="currentColor"
                          d="m279.14 288 14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z">
                      </path>
                  </svg>
              </a>
              <a class="text-gray-700 hover:text-[#184b81]" aria-label="Visit TrendyMinds Instagram" href="" target="_blank"><svg
                      xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" class="h-8">
                      <path fill="currentColor"
                          d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z">
                      </path>
                  </svg>
              </a>
              <a class="text-gray-700 hover:text-[#184b81]" aria-label="Visit TrendyMinds Twitter" href="" target="_blank"><svg
                      class="h-8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                      <path fill="currentColor"
                          d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z">
                      </path>
                  </svg>
              </a>
          </div>
          </div>

          {/* Right Image */}
          <div className="px-4 lg:w-3/5">
            <img src={UI4} alt="UI4" className="rounded-lg shadow-xl object-cover w-full" />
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
       <section id="features" className="text-gray-700 body-font border-t border-gray-200 mt-10">
          <div className="max-w-5xl mx-auto mt-24 ">
          <div class="flex flex-col items-center leading-7 text-center text-gray-900 border-0 border-gray-200 mb-12">
            <h2 id="features"
                class="box-border m-0 text-3xl font-semibold leading-tight tracking-tight text-black border-solid sm:text-4xl md:text-5xl mt-5">
                Enterprise-Grade Features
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
        <section class="container mx-auto my-20 px-5 py-24 bg-[#184b81] rounded-lg text-center text-white">
            <h3 class="text-5xl font-semibold">Ready to grow your business?</h3>
            <p class="mt-8 text-xl font-light">Streamline operations and boost efficiency with easy-to-use solutions.
            </p>
            <p class="mt-8">
            <button type="button" 
            class="py-5 px-16 text-lg bg-[#267cae] hover:bg-[#39b7ff] rounded-lg text-white" onClick={() => window.location.href = '/freetrial'}>
              Register for Free Version
            </button>
            </p>
        </section>  



       {/* Price Section */}
       <section id="pricing">
        <div class="sm:flex sm:flex-col sm:align-center p-10">
        <div class="flex flex-col items-center leading-7 text-center text-gray-900 border-0 border-gray-200">
            <h2 id="pricing"
                class="box-border m-0 text-3xl font-semibold leading-tight tracking-tight text-black border-solid sm:text-4xl md:text-5xl">
                Simple, Transparent Pricing
            </h2>
            <p class="box-border mt-2 text-xl text-gray-900 border-solid sm:text-2xl">
            </p>
        </div>
            <div
                class="mt-12 space-y-3 sm:mt-16 sm:space-y-0 sm:grid sm:grid-cols-3 sm:gap-6 md:max-w-5xl md:mx-auto xl:grid-cols-3">
                <div class="border border-slate-200 rounded-lg shadow-sm divide-y divide-slate-200">
                    <div class="p-6">
                        <h2 class="text-xl leading-6 font-bold text-slate-900">7 Days Free Trial</h2>
                        <p class="mt-2 text-base text-slate-700 leading-tight">For new makers who want to fine-tune and test an
                            idea.</p>
                        <p class="mt-8">
                            <span class="text-4xl font-bold text-slate-900 tracking-tighter">$0</span>

                            <span class="text-base font-medium text-slate-500">/mo</span>
                        </p><a href="/freetrial"
                            class="mt-8 block w-full bg-[#184b81] rounded-md py-2 text-sm font-semibold text-white text-center">Start Free Trial</a>
                    </div>
                    <div class="pt-6 pb-8 px-6">
                        <h3 class="text-sm font-bold text-slate-900 tracking-wide uppercase">What's included</h3>
                        <ul role="list" class="mt-4 space-y-3">
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">Maximum admins limited to One</span>
                            </li>
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">Maximum door creation limited to One</span>
                            </li>
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">Admin can create five users</span>
                            </li>
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">Real-time analytics</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="border border-slate-200 rounded-lg shadow-sm divide-y divide-slate-200">
                    <div class="p-6">
                        <h2 class="text-xl leading-6 font-bold text-slate-900">30 Days Limited Features</h2>
                        <p class="mt-2 text-base text-slate-700 leading-tight">More suitable for small companies with low price limited features.</p>
                        <p class="mt-8">
                            <span class="text-4xl font-bold text-slate-900 tracking-tighter">$20</span>

                            <span class="text-base font-medium text-slate-500">/mo</span>
                        </p><a href="/limitedfeatures"
                            class="mt-8 block w-full bg-[#184b81] rounded-md py-2 text-sm font-semibold text-white text-center">Register now</a>
                    </div>
                    <div class="pt-6 pb-8 px-6">
                        <h3 class="text-sm font-bold text-slate-900 tracking-wide uppercase">What's included</h3>
                        <ul role="list" class="mt-4 space-y-3">
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">All free features</span>
                            </li>
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">Maximum admins limited to Five</span>
                            </li>
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">Maximum door creations limited to Twenty</span>
                            </li>
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">Real-time analytics</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="border border-slate-200 rounded-lg shadow-sm divide-y divide-slate-200">
                    <div class="p-6">
                        <h2 class="text-xl leading-6 font-bold text-slate-900">Shipper</h2>
                        <p class="mt-2 text-base text-slate-700 leading-tight">More suitable for huge companies including unlimited features.</p>
                        <p class="mt-8">
                            <span class="text-4xl font-bold text-slate-900 tracking-tighter">$40</span>

                            <span class="text-base font-medium text-slate-500">/mo</span>
                        </p><a href="/unlimitedfeatures"
                            class="mt-8 block w-full bg-[#184b81] rounded-md py-2 text-sm font-semibold text-white text-center">Register now</a>
                    </div>
                    <div class="pt-6 pb-8 px-6">
                        <h3 class="text-sm font-bold text-slate-900 tracking-wide uppercase">What's included</h3>
                        <ul role="list" class="mt-4 space-y-3">
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">All Standard features</span>
                            </li>
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">Unlimited admins</span>
                            </li>
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">Unlimited Doors</span>
                            </li>
                            <li class="flex space-x-3">
                                <svg xmlns="http://www.w3.org/2000/svg" class="flex-shrink-0 h-5 w-5 text-green-400" width="24"
                                    height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none"
                                    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                    <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                    <path d="M5 12l5 5l10 -10"></path>
                                </svg>
                                <span class="text-base text-slate-700">Real-time analytics</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        </section>


        {/* AboutUs Section */}
        <section id="about" className="pt-20 px-5 md:pt-10 border-t border-gray-200">
          <div className="flex flex-col mt-10 items-center leading-7 text-center text-gray-900 border-0 border-gray-200">
            <h2 id="team" className="box-border m-0 text-3xl font-semibold leading-tight tracking-tight text-black border-solid sm:text-4xl md:text-5xl">
              About Us
            </h2>
          </div>
          <div className="container mx-auto px-1 lg:flex lg:items-center mt-10 mb-10">
            <div className="px-4 lg:w-1/3 flex items-center justify-center">
              <img src={logo} alt="logo" className="rounded-2xl w-full max-w-xs sm:max-w-sm md:max-w-md" />
            </div>
            <div className="text-center lg:text-left lg:w-2/3">
              <p className="text-base text-slate-700 text-justify mt-5">
                Welcome to <span className="font-semibold">SecurePass AI</span>, an innovative room access solution designed to simplify and modernize access management for enterprises and companies. Say goodbye to the hassle of physical keycards. With our system, users can unlock doors using their mobile devices by scanning a QR code and verifying their identity through facial recognition.
              </p>
              <p className="text-base text-slate-700 text-justify mt-4">
                As part of SLT's mission to empower Sri Lankan businesses, SecurePass AI offers an advanced and seamless way to manage access to rooms and facilities, ensuring enhanced security, ease of use, and improved workflows.
              </p>
              <h2 className="text-lg font-semibold text-gray-800 mb-3 dark:text-slate-100 mt-5">Our Mission</h2>
              <p className="text-base text-slate-700 text-justify">
                To revolutionize room access management by providing businesses with a hassle-free, efficient, and modern solution that promotes smooth workflows and eliminates the need for physical tools.
              </p>
              <h2 className="text-lg font-semibold text-gray-800 mb-3 dark:text-slate-100 mt-5">Our Vision</h2>
              <p className="text-base text-slate-700 text-justify">
                Our vision is to deliver a secure, user-friendly, and efficient room access system that simplifies access management for enterprises. By integrating QR code and facial recognition technology, we aim to help Sri Lankan businesses enhance workplace security, streamline daily operations, and transition to a more modern and digital approach, reducing the dependence on physical tools.
              </p>
            </div>
          </div>
        </section>


        {/* Team Section */}  
        <section id="ourteam" class="text-gray-700 body-font border-t border-gray-200 mt-5 px-5">
        <div class="container px-5 py-24 mx-auto">
          <div class="flex flex-col text-center w-full mb-20">
          <div class="flex flex-col items-center leading-7 text-center text-gray-900 border-0 border-gray-200">
            <h2 id="team"
                class="box-border m-0 text-3xl font-semibold leading-tight tracking-tight text-black border-solid sm:text-4xl md:text-5xl">
                Meet Our Team
            </h2>
            <p class="box-border mt-2 text-xl text-gray-900 border-solid sm:text-2xl">
            </p>
        </div>
        {/* <p className="lg:w-2/3 mx-auto leading-relaxed text-base text-justify">
          Our team is composed of dedicated professionals committed to delivering innovative and secure access solutions. 
          With expertise in AI, Devops, Quality Assuarance and software development, we strive to enhance workplace security and streamline access management for businesses of all sizes.
        </p> */}

          </div>
          <div class="flex flex-wrap -m-2">
            <div class="p-2 lg:w-1/3 md:w-1/2 w-full">
              <div class="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                      <img
                        src={avatar}
                        className="w-14 h-14 object-cover rounded-full"
                      />
                <div class="flex-grow">
                  <h2 class="text-gray-900 title-font font-medium px-4">Chathura Dissanayake</h2>
                  <p class="text-gray-500 px-4">UI/UX Designer, Full Stack Devoloper, DevOps</p>
                </div>
              </div>
            </div>
            <div class="p-2 lg:w-1/3 md:w-1/2 w-full">
            <div class="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                      <img
                        src={avatar}
                        className="w-14 h-14 object-cover rounded-full"
                      />
                <div class="flex-grow">
                  <h2 class="text-gray-900 title-font font-medium px-4">Shavindu Rajapaksha</h2>
                  <p class="text-gray-500 px-4">UI/UX Designer, Full Stack Developer, DevOps</p>
                </div>
              </div>
            </div>
            <div class="p-2 lg:w-1/3 md:w-1/2 w-full">
            <div class="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                      <img
                        src={avatar}
                        className="w-14 h-14 object-cover rounded-full"
                      />
                <div class="flex-grow">
                  <h2 class="text-gray-900 title-font font-medium px-4">Yoosuf Aathil</h2>
                  <p class="text-gray-500 px-4">UI/UX Designer, Full Stack Developer</p>
                </div>
              </div>
            </div>
            <div class="p-2 lg:w-1/3 md:w-1/2 w-full">
            <div class="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                      <img
                        src={avatar}
                        className="w-14 h-14 object-cover rounded-full"
                      />
                <div class="flex-grow">
                  <h2 class="text-gray-900 title-font font-medium px-4">Mohamed Afraar</h2>
                  <p class="text-gray-500 px-4">UI/UX Designer, Frontend Developer, QA Tester</p>
                </div>
              </div>
            </div>
            <div class="p-2 lg:w-1/3 md:w-1/2 w-full">
            <div class="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                      <img
                        src={avatar}
                        className="w-14 h-14 object-cover rounded-full"
                      />
                <div class="flex-grow">
                  <h2 class="text-gray-900 title-font font-medium px-4">Malisha Sandeep</h2>
                  <p class="text-gray-500 px-4">Full Stack Developer</p>
                </div>
              </div>
            </div>
            <div class="p-2 lg:w-1/3 md:w-1/2 w-full">
            <div class="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                      <img
                        src={avatar}
                        className="w-14 h-14 object-cover rounded-full"
                      />
                <div class="flex-grow">
                  <h2 class="text-gray-900 title-font font-medium px-4">Ravindu Rashmika</h2>
                  <p class="text-gray-500 px-4">Full Stack Developer</p>
                </div>
              </div>
            </div>
            <div class="p-2 lg:w-1/3 md:w-1/2 w-full">
            <div class="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                      <img
                        src={avatar}
                        className="w-14 h-14 object-cover rounded-full"
                      />
                <div class="flex-grow">
                  <h2 class="text-gray-900 title-font font-medium px-4">Rashmi Kavindya</h2>
                  <p class="text-gray-500 px-4">DevOps</p>
                </div>
              </div>
            </div>
            <div class="p-2 lg:w-1/3 md:w-1/2 w-full">
            <div class="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                      <img
                        src={avatar}
                        className="w-14 h-14 object-cover rounded-full"
                      />
                <div class="flex-grow">
                  <h2 class="text-gray-900 title-font font-medium px-4">Supipi Jayas</h2>
                  <p class="text-gray-500 px-4">QA Tester</p>
                </div>
              </div>
            </div>
            <div class="p-2 lg:w-1/3 md:w-1/2 w-full">
              <div class="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                      <img
                        src={avatar}
                        className="w-14 h-14 object-cover rounded-full"
                      />
                <div class="flex-grow">
                  <h2 class="text-gray-900 title-font font-medium px-4">abc</h2>
                  <p class="text-gray-500 px-4">abc</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Footer Section */}  
      <footer class="bg-[#184b81] text-white py-8">
          <div class="container mx-auto px-4">
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div>
                      <h4 class="text-lg font-bold mb-4">SecurePass AI</h4>
                      <p>SecurePass AI is the all-in-one solution for productivity and team collaboration.</p>
                  </div>
                  <div>
                      <h4 class="text-lg font-bold mb-4">Quick Links</h4>
                      <ul class="space-y-2">
                          <li><a href="#features" class="hover:text-gray-300">Features</a></li>
                          <li><a href="#pricing" class="hover:text-gray-300">Pricing</a></li>
                      </ul>
                  </div>
                  <div>
                      <h4 class="text-lg font-bold mb-4">Contact Us</h4>
                      <ul class="space-y-2">
                          <li><a href="#" class="hover:text-gray-300">support@sltmobitel.com</a></li>
                          <li><a href="#" class="hover:text-gray-300">+94 11 32321313</a></li>
                      </ul>
                  </div>
                  <div>
                      <h4 class="text-lg font-bold mb-4">Follow Us</h4>
                      <div class="flex space-x-4">
                          <a href="#" class="hover:text-blue-400"><i class="fab fa-facebook fa-lg"></i></a>
                          <a href="#" class="hover:text-blue-400"><i class="fab fa-twitter fa-lg"></i></a>
                          <a href="#" class="hover:text-pink-500"><i class="fab fa-instagram fa-lg"></i></a>
                      </div>
                  </div>
              </div>
              <div class="text-center mt-8">
                  <p>© 2025 SecurePass AI. All rights reserved.</p>
              </div>
          </div>
      </footer>

      </div>
  );
}
















// import { useState } from 'react';
// import { HashLink as Link } from 'react-router-hash-link';
// import { BrowserRouter as Router } from 'react-router-dom';
// import { LockClosedIcon, FingerPrintIcon, UserGroupIcon, ChartBarIcon, DevicePhoneMobileIcon } from '@heroicons/react/24/outline';
// import { toast, Toaster } from 'react-hot-toast';

// export default function App() {
// const [formData, setFormData] = useState({
//   company: '',
//   address: '',
//   admins: {
//     admin1: { firstName: '', lastName: '', email: '' },
//     admin2: { firstName: '', lastName: '', email: '' }
//   }
// });
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const features = [
//     { icon: FingerPrintIcon, title: "Face Recognition", desc: "Biometric authentication for secure entry" },
//     { icon: UserGroupIcon, title: "Role-Based Access", desc: "Multi-level admin controls" },
//     { icon: LockClosedIcon, title: "Automated Permissions", desc: "Schedule access by time/location" },
//     { icon: ChartBarIcon, title: "Audit Logs", desc: "Real-time entry/exit tracking" },
//     { icon: DevicePhoneMobileIcon, title: "Mobile App", desc: "Manage access remotely" }
//   ];

//   const testimonials = [
//     { text: "Reduced our security costs by 40%", author: "Tech Corp CIO" },
//     { text: "Most reliable access system we've used", author: "SecureCo CTO" }
//   ];

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
  
//     try {
//       const response = await fetch('api/guest/create-company-request', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           name: formData.company,
//           address: formData.address,
//           admins: [
//             formData.admins.admin1,
//             formData.admins.admin2
//           ]
//         }),
//       });
  
//       const data = await response.json(); // Add this line to parse the response
  
//       if (!response.ok) {
//         throw new Error(data.error || 'Submission failed');
//       }
  
//       // Clear form on success
//       setFormData({
//         company: '',
//         address: '',
//         admins: {
//           admin1: { firstName: '', lastName: '', email: '' },
//           admin2: { firstName: '', lastName: '', email: '' }
//         }
//       });
  
//       // Success toast - now using the properly parsed data
//       toast.success(data.message || 'Company request created successfully!', {
//         duration: 4000,
//         position: 'top-center',
//         icon: '✅',
//       });
  
//     } catch (error) {
//       // Improved error handling
//       const errorMessage = error.message || 'Failed to submit request. Please try again.';
//       toast.error(errorMessage, {
//         duration: 4000,
//         position: 'top-center',
//         icon: '❌',
//       });
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//       <div className="min-h-screen bg-gray-50">
//       <Toaster />
//         {/* Header */}
//         <nav className="bg-white shadow-sm sticky top-0 z-50">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="flex justify-between h-16 items-center">
//               <div className="flex-shrink-0 flex items-center">
//                 <span className="text-2xl font-bold text-blue-600">SecurePass</span>
//               </div>
              
//               <div className="hidden md:flex items-center space-x-8">
//                 <Link to="#features" className="text-gray-700 hover:text-blue-600">Features</Link>
//                 <Link to="#pricing" className="text-gray-700 hover:text-blue-600">Pricing</Link>
//                 <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
//                   Request Demo
//                 </button>
//               </div>
//             </div>
//           </div>
//         </nav>

//         {/* Hero Section */}
//         <section className="bg-gradient-to-r from-blue-50 to-cyan-50 py-20">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//             <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
//               Modernize Door Access with AI Security
//             </h1>
//             <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
//               Automate building access with facial recognition and centralized control for enterprises
//             </p>
//             <div className="flex justify-center space-x-4">
//               <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg text-lg hover:bg-blue-50">
//                 Watch Demo
//               </button>
//             </div>
//             {/* Replace the existing image preview with this video player */}
//             <div className="mt-12 bg-white p-6 rounded-xl shadow-lg max-w-4xl mx-auto">
//             <video 
//               autoPlay
//               muted
//               loop
//               playsInline
//               className="rounded-lg w-full h-auto"
//             >
//               <source src="/videos/sltvideo.mp4" type="video/mp4" />
//               Your browser does not support the video tag.
//             </video>
//             </div>
//           </div>
//         </section>

//         {/* Features Section */}
//         <section id="features" className="py-20">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <h2 className="text-3xl font-bold text-center mb-12">Enterprise-Grade Features</h2>
//             <div className="grid md:grid-cols-3 gap-8">
//               {features.map((feature, idx) => (
//                 <div key={idx} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
//                   <feature.icon className="h-12 w-12 text-blue-600 mb-4" />
//                   <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
//                   <p className="text-gray-600">{feature.desc}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* Request Form Section */}
//         <section className="bg-blue-900 text-white py-20">
//         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl font-bold mb-4">Get Started in 3 Minutes</h2>
//             <p className="text-blue-200">Set up your company's secure access system today</p>
//           </div>
          
//           <form onSubmit={handleSubmit} className="space-y-6">
//             {/* Company Information */}
//             <div className="grid md:grid-cols-2 gap-6">
//               <input
//                 type="text"
//                 placeholder="Company Name"
//                 className="p-3 rounded-lg bg-blue-800 border border-blue-700"
//                 required
//                 value={formData.company}
//                 onChange={(e) => setFormData({...formData, company: e.target.value})}
//               />
//               <input
//                 type="text"
//                 placeholder="Company Address"
//                 className="p-3 rounded-lg bg-blue-800 border border-blue-700"
//                 required
//                 value={formData.address}
//                 onChange={(e) => setFormData({...formData, address: e.target.value})}
//               />
//             </div>

//             {/* Admin 1 Details */}
//             <div className="bg-blue-800 p-6 rounded-xl">
//               <h3 className="text-lg font-semibold mb-4">Primary Admin Details</h3>
//               <div className="grid md:grid-cols-3 gap-4">
//                 <input
//                   type="text"
//                   placeholder="First Name"
//                   className="p-3 rounded-lg bg-blue-700 border border-blue-600"
//                   required
//                   value={formData.admins.admin1.firstName}
//                   onChange={(e) => setFormData({
//                     ...formData,
//                     admins: {
//                       ...formData.admins,
//                       admin1: {
//                         ...formData.admins.admin1,
//                         firstName: e.target.value
//                       }
//                     }
//                   })}
//                 />
//                 <input
//                   type="text"
//                   placeholder="Last Name"
//                   className="p-3 rounded-lg bg-blue-700 border border-blue-600"
//                   required
//                   value={formData.admins.admin1.lastName}
//                   onChange={(e) => setFormData({
//                     ...formData,
//                     admins: {
//                       ...formData.admins,
//                       admin1: {
//                         ...formData.admins.admin1,
//                         lastName: e.target.value
//                       }
//                     }
//                   })}
//                 />
//                 <input
//                   type="email"
//                   placeholder="Admin Email"
//                   className="p-3 rounded-lg bg-blue-700 border border-blue-600"
//                   required
//                   value={formData.admins.admin1.email}
//                   onChange={(e) => setFormData({
//                     ...formData,
//                     admins: {
//                       ...formData.admins,
//                       admin1: {
//                         ...formData.admins.admin1,
//                         email: e.target.value
//                       }
//                     }
//                   })}
//                 />
//               </div>
//             </div>

//             {/* Admin 2 Details */}
//             <div className="bg-blue-800 p-6 rounded-xl">
//               <h3 className="text-lg font-semibold mb-4">Secondary Admin Details</h3>
//               <div className="grid md:grid-cols-3 gap-4">
//                 <input
//                   type="text"
//                   placeholder="First Name"
//                   className="p-3 rounded-lg bg-blue-700 border border-blue-600"
//                   required
//                   value={formData.admins.admin2.firstName}
//                   onChange={(e) => setFormData({
//                     ...formData,
//                     admins: {
//                       ...formData.admins,
//                       admin2: {
//                         ...formData.admins.admin2,
//                         firstName: e.target.value
//                       }
//                     }
//                   })}
//                 />
//                 <input
//                   type="text"
//                   placeholder="Last Name"
//                   className="p-3 rounded-lg bg-blue-700 border border-blue-600"
//                   required
//                   value={formData.admins.admin2.lastName}
//                   onChange={(e) => setFormData({
//                     ...formData,
//                     admins: {
//                       ...formData.admins,
//                       admin2: {
//                         ...formData.admins.admin2,
//                         lastName: e.target.value
//                       }
//                     }
//                   })}
//                 />
//                 <input
//                   type="email"
//                   placeholder="Admin Email"
//                   className="p-3 rounded-lg bg-blue-700 border border-blue-600"
//                   required
//                   value={formData.admins.admin2.email}
//                   onChange={(e) => setFormData({
//                     ...formData,
//                     admins: {
//                       ...formData.admins,
//                       admin2: {
//                         ...formData.admins.admin2,
//                         email: e.target.value
//                       }
//                     }
//                   })}
//                 />
//               </div>
//             </div>

//             {/* Demo Request Checkbox */}
//             <div className="flex items-center space-x-2">
//               <input
//                 type="checkbox"
//                 className="rounded text-blue-600"
//                 onChange={(e) => setFormData({...formData, requestDemo: e.target.checked})}
//               />
//               <span>Request a personalized demo</span>
//             </div>
            
//             {/* Submit Button */}
//             <button
//               type="submit"
//               disabled={isSubmitting}
//               className={`w-full ${
//                 isSubmitting ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
//               } text-white py-4 rounded-lg font-semibold transition-colors`}
//             >
//               {isSubmitting ? 'Submitting...' : 'Request Access'}
//             </button>
            
//             <p className="text-center text-blue-200 text-sm">
//               We comply with GDPR regulations. Your data is 100% secure.
//             </p>
//           </form>
//         </div>
//       </section>

//         {/* Footer */}
//         <footer className="bg-gray-900 text-gray-300 py-12">
//           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//             <div className="grid md:grid-cols-4 gap-8">
//               <div>
//                 <h3 className="text-white font-semibold mb-4">SecureAccess Pro</h3>
//                 <p className="text-sm">Enterprise door access automation platform</p>
//               </div>
//               <div>
//                 <h4 className="text-white font-semibold mb-4">Product</h4>
//                 <ul className="space-y-2 text-sm">
//                   <li><a href="#" className="hover:text-white">Features</a></li>
//                   <li><a href="#" className="hover:text-white">Security</a></li>
//                   <li><a href="#" className="hover:text-white">Pricing</a></li>
//                 </ul>
//               </div>
//               <div>
//                 <h4 className="text-white font-semibold mb-4">Company</h4>
//                 <ul className="space-y-2 text-sm">
//                   <li><a href="#" className="hover:text-white">About</a></li>
//                   <li><a href="#" className="hover:text-white">Blog</a></li>
//                   <li><a href="#" className="hover:text-white">Careers</a></li>
//                 </ul>
//               </div>
//               <div>
//                 <h4 className="text-white font-semibold mb-4">Legal</h4>
//                 <ul className="space-y-2 text-sm">
//                   <li><a href="#" className="hover:text-white">Privacy</a></li>
//                   <li><a href="#" className="hover:text-white">Terms</a></li>
//                   <li><a href="#" className="hover:text-white">GDPR</a></li>
//                 </ul>
//               </div>
//             </div>
//             <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
//               © 2024 SecureAccess Pro. All rights reserved.
//             </div>
//           </div>
//         </footer>
//       </div>
//   );
// }
