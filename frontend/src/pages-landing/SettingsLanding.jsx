import React from 'react';
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import { useNavigate } from 'react-router-dom';
import FooterLanding from "../components-landing/Footer-Landing";
import LandingPageHeader from "../components-landing/Header-Landing";
import ScrollToTop from "../components-landing/ScrollToTop-Landing";



const Settings = () => {
    const navigate = useNavigate();

    const handleBackNavigation = () => {
        navigate('/HomeLanding');
    };

  return (
    <div className="min-h-screen bg-gray-50 mt-10 ">
    {/* Static LandingPageHeader */}
    <ScrollToTop />
    <div className="fixed top-0 left-0 w-full z-50 mb-10">
      <LandingPageHeader />
    </div>
    <div className="pt-16 pb-12 flex justify-center min-h-screen bg-gray-50 dark:bg-slate-600">
    <div className="bg-white shadow-md rounded-md p-8 w-full max-w-md dark:bg-slate-800">         <div className="title flex items-center space-x-2 mb-8 dark:text-slate-100">
            <GoChevronLeft className="cursor-pointer" onClick={handleBackNavigation} />
            <span className='font-semibold'>Settings</span>
        </div>

        <nav className="flex min-w-[240px] flex-col gap-1 p-1.5 dark:text-slate-100">
            <div
                role="button"
                onClick={() => navigate('/LanguagesLanding')}
                className="text-slate-800 dark:text-slate-100 dark:hover:bg-slate-600 flex w-full items-center rounded-md p-3 transition-all hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 justify-between">
                Language
                <GoChevronRight className='text-gray-500'/>
            </div>
            <hr />

            <div
                role="button"
                onClick={() => navigate('/ThemeToggleLanding')}
                className="text-slate-800 dark:text-slate-100 dark:hover:bg-slate-600 flex w-full items-center rounded-md p-3 transition-all hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 justify-between">
                Theme
                <GoChevronRight className='text-gray-500'/>
            </div>
            <hr />

            <div
                role="button"
                onClick={() => navigate('/AppInfoLanding')}
                className="text-slate-800 dark:text-slate-100 dark:hover:bg-slate-600 flex w-full items-center rounded-md p-3 transition-all hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 justify-between">   
                App Information
                <GoChevronRight className='text-gray-500'/>
            </div>
            <hr />

            <div
                role="button"
                onClick={() => navigate('/ContactUsLanding')}
                className="text-slate-800 dark:text-slate-100 dark:hover:bg-slate-600 flex w-full items-center rounded-md p-3 transition-all hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 justify-between">
                Contact us
                <GoChevronRight className='text-gray-500'/>
            </div>
            <hr />

            <div
                role="button"
                onClick={() => navigate('/AboutUsLanding')}
                className="text-slate-800 dark:text-slate-100 dark:hover:bg-slate-600 flex w-full items-center rounded-md p-3 transition-all hover:bg-slate-100 focus:bg-slate-100 active:bg-slate-100 justify-between">
                About us
                <GoChevronRight className='text-gray-500'/>
            </div>
            <hr />
        </nav>
    </div>
    </div>
        <FooterLanding />
    </div>
  )
}

export default Settings;
