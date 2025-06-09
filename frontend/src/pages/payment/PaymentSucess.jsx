import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FaCheckCircle, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import { Button } from 'react-scroll';
import logo_landing from "./../../assets/logo_landing.png";
import { Menu, X } from "lucide-react";

const PaymentSuccess = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const orderId = queryParams.get('order_id');
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orderStatus, setOrderStatus] = useState('pending');

  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const updateOrderStatus = async () => {
      if (!orderId) {
        setError('Invalid order ID');
        setLoading(false);
        return;
      }

      try {
        const apiKey = import.meta.env.VITE_MARKETPLACE_API_KEY; // Get API token from environment variables
        
        const response = await fetch(`https://securepass.sltdigitallab.lk/api/payment/succes/${orderId}`, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ status: 'completed' }),
        });

        if (!response.ok) {
          throw new Error('Failed to update order status');
        }

        const data = await response.json();
        setOrderStatus(data.status);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    updateOrderStatus();
  }, [orderId]);

  if (!orderId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Payment Error</h1>
          <p className="text-gray-600">Invalid order reference. Please contact support.</p>
        </div>
      </div>
    );
  }

  return (
    <div div className="min-h-screen bg-gray-50 flex flex-col">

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

    <div className="mb-5 my-5 bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full text-center">
        {loading ? (
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200 rounded-full w-12 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-6"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
          </div>
        ) : error ? (
          <>
            <h1 className="text-2xl font-bold text-red-600 mb-4">Payment Update Failed</h1>
            <p className="text-gray-600 mb-4">{error}</p>
            <p className="text-gray-600">Your payment was successful but we failed to update the order status. Please contact support with your order ID: {orderId}</p>
          </>
        ) : (
          <>
            <div className="text-green-500 mx-auto flex items-center justify-center w-16 h-16 mb-4">
              <FaCheckCircle className="w-full h-full" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h1>
            <p className="text-gray-600 mb-4">Thank you for your purchase!</p>
            
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <p className="text-sm font-semibold text-gray-700">Order ID</p>
              <p className="text-gray-600 font-mono">{orderId}</p>
            </div>

            <div className="mb-6">
              <p className="text-gray-600 mb-2">
                Order Status: <span className="font-semibold capitalize">{orderStatus}</span>
              </p>
              <p className="text-sm text-gray-500">A confirmation email has been sent to your registered address.</p>
            </div>
            <div className="mb-6">
            <a  href='/'> Back to Home</a> 
            </div>
            <div className="border-t pt-6">
              <h3 className="text-sm font-semibold text-gray-600 mb-3">Need Help?</h3>
              <div className="flex justify-center space-x-6">
                <div className="flex items-center text-gray-500 hover:text-blue-600">
                  <FaEnvelope className="mr-2" />
                  <a href="mailto:support@sltmobitel.com">Email Support</a>
                </div>
                <div className="flex items-center text-gray-500 hover:text-blue-600">
                  <FaPhoneAlt className="mr-2" />
                  <a href="tel:+11234567890">+94 11 32321313</a>
                </div>
              </div>
            </div>
          </>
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
                          <li><a href="/signin" className="hover:text-gray-300">Login</a></li>
                          <li><a href="/" className="hover:text-gray-300">Home</a></li>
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
};

export default PaymentSuccess;