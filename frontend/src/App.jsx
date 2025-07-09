import axios from "axios";
import React, { useEffect, useRef } from "react";
import { Toaster } from "react-hot-toast";
import { Route, BrowserRouter as Router, Routes, useLocation } from "react-router-dom";
import { ThemeProvider } from "../context/ThemeContext";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "@asgardeo/auth-react";

// User app pages
import AboutUs from "./pages/AboutUs";
import AppInfo from "./pages/AppInfo";
import AskPermission from "./pages/AskPermission";
import ChangePassword from "./pages/ChangePassword";
import ChangeUsername from "./pages/ChangeUsername";
import ContactUs from "./pages/ContactUs";
import EntrancePage from "./pages/EntrancePage";
import FaceRegistration from "./pages/FaceRegistration";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import Languages from "./pages/Languages";
import MarkLeave from "./pages/MarkLeave";
import MyLogbook from "./pages/MyLogbook";
import MyPermissions from "./pages/MyPermissions";
import Notification from "./pages/Notification";
import Profile from "./pages/Profile";
import ProfilePictureUpload from "./pages/ProfilePictureUpload";
import ResetPassword from "./pages/ResetPassword";
import Settings from "./pages/Settings";
import SignIn from "./pages/SignIn";
import Success from "./pages/Success";
import ThemeToggle from "./pages/ThemeToggle";
import TypeCode from "./pages/TypeCode";
import FreeTrial from './pages/FreeTrial';
import TrialForm from './pages/TrialForm';
import LimitedFeatures from './pages/LimitedFeatures';
import UnLimitedFeatures from './pages/UnlimitedFeatures';
import UnLimited365Features from "./pages/Unlimited365Features";
import LandingPage from './pages/LandingPage';
import Checkout from "./pages/payment/Checkout";
import PaymentSucess from "./pages/payment/PaymentSucess";

// Landing app pages
import AboutUsLanding from "./pages-landing/AboutUsLanding";
import AppInfoLanding from "./pages-landing/AppInfoLanding";
import AskPermissionLanding from "./pages-landing/AskPermissionLanding";
import ContactUsLanding from "./pages-landing/ContactUsLanding";
import EntrancePageLanding from "./pages-landing/EntrancePageLanding";
import HomeLanding from "./pages-landing/HomeLanding";
import LanguagesLanding from "./pages-landing/LanguagesLanding";
import MarkLeaveLanding from "./pages-landing/MarkLeaveLanding";
import MyLogbookLanding from "./pages-landing/MyLogbookLanding";
import MyPermissionsLanding from "./pages-landing/MyPermissionsLanding";
import NotificationLanding from "./pages-landing/NotificationLanding";
import ProfileLanding from "./pages-landing/ProfileLanding";
import SettingsLanding from "./pages-landing/SettingsLanding";
import ThemeToggleLanding from "./pages-landing/ThemeToggleLanding";
import TypeCodeLanding from "./pages-landing/TypeCodeLanding";

//landing page admin app
import Dashboard from "./pages-landing-admin/admin.Dashboard";
import Users from "./pages-landing-admin/admin.Users";
import UserProfile from "./pages-landing-admin/admin.UserProfile";
import Doors from "./pages-landing-admin/admin.Doors";
import DoorDetails from "./pages-landing-admin/admin.DoorDetails";
import QRGenerator from "./pages-landing-admin/admin.QRGenerator";
import adminSettings from "./pages-landing-admin/admin.Settings";
import adminProfile from "./pages-landing-admin/admin.Profile";


// axios.defaults.baseURL = import.meta.env.VITE_API_URL;
axios.defaults.withCredentials = true;

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const prevPathname = useRef(pathname);

  // useEffect(() => {
  //   if (prevPathname.current !== pathname) {
  //     prevPathname.current = pathname;
  //     window.location.reload();
  //   }
  // }, [pathname]);

  return null;
};

const config = {
  signInRedirectURL: "http://localhost:3001/home",
  signOutRedirectURL: "http://localhost:3001/",
  clientID: "XQ4cDPSPgVYOcd0HFSBIK332CSMa",
  baseUrl: "https://143.198.88.114:9443/t/securepass.sltdigitallab.lk",
  scope: [ "openid", "profile", "roles" ],
  orgHandle: "securepass.sltdigitallab.lk"
};

function App() {
  return (
    <ThemeProvider>
      <Router>
      <AuthProvider config={config}>
          
          <Toaster position="top-center" toastOptions={{ duration: 2000 }} />
          <Routes>
            <Route path="/signin" element={<SignIn />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            <Route path="/verify-code" element={<TypeCode />} />

            <Route path="/" element={<LandingPage />} />
            <Route path="/freetrial" element={<FreeTrial />} />
            <Route path="/trialform" element={<TrialForm />} />
            <Route path="/limitedfeatures" element={<LimitedFeatures />} />
            <Route path="/unlimitedfeatures" element={<UnLimitedFeatures />} />
            <Route path="/unlimited365features" element={<UnLimited365Features />} />

            {/* Landing Page User App */}
            <Route path="/AboutUsLanding" element={<AboutUsLanding />} />
            <Route path="/AppInfoLanding" element={<AppInfoLanding />} />
            <Route path="/AskPermissionLanding" element={<AskPermissionLanding />} />
            <Route path="/ContactUsLanding" element={<ContactUsLanding />} />
            <Route path="/EntrancePageLanding" element={<EntrancePageLanding />} />
            <Route path="/HomeLanding" element={<HomeLanding />} />
            <Route path="/LanguagesLanding" element={<LanguagesLanding />} />
            <Route path="/MarkLeaveLanding" element={<MarkLeaveLanding />} />
            <Route path="/MyLogbookLanding" element={<MyLogbookLanding />} />
            <Route path="/MyPermissionsLanding" element={<MyPermissionsLanding />} />
            <Route path="/NotificationLanding" element={<NotificationLanding />} />
            <Route path="/ProfileLanding" element={<ProfileLanding />} />
            <Route path="/SettingsLanding" element={<SettingsLanding />} />
            <Route path="/ThemeToggleLanding" element={<ThemeToggleLanding />} />
            <Route path="/TypeCodeLanding" element={<TypeCodeLanding />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/notify" element={<PaymentSucess />} />


          {/* Landing page admin app */}
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin.dashboard" element={<Dashboard /> }/>
          <Route path="/admin.users" element={<Users />} />
          <Route path="/admin.usersprofile" element={<UserProfile />} />
          <Route path="/admin.doors" element={<Doors />} />
          <Route path="/admin.doorsprofile" element={<DoorDetails />} />
          <Route path="/admin.create-door" element={<QRGenerator />} />
          <Route path="/admin.settings" element={<adminSettings />} />
          <Route path="/admin.profile" element={<adminProfile /> } />


            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/upload-picture"
              element={
                <ProtectedRoute>
                  <ProfilePictureUpload />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Settings />
                </ProtectedRoute>
              }
            />

            <Route
              path="/theme"
              element={
                <ProtectedRoute>
                  <ThemeToggle />
                </ProtectedRoute>
              }
            />
            <Route
              path="/entrancepage"
              element={
                <ProtectedRoute>
                  <EntrancePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/app-info"
              element={
                <ProtectedRoute>
                  <AppInfo />
                </ProtectedRoute>
              }
            />
            <Route
              path="/contactus"
              element={
                <ProtectedRoute>
                  <ContactUs />
                </ProtectedRoute>
              }
            />
            <Route
              path="/markleave"
              element={
                <ProtectedRoute>
                  <MarkLeave />
                </ProtectedRoute>
              }
            />
            <Route
              path="/askpermission"
              element={
                <ProtectedRoute>
                  <AskPermission />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mylogbook"
              element={
                <ProtectedRoute>
                  <MyLogbook />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mypermissions"
              element={
                <ProtectedRoute>
                  <MyPermissions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/success"
              element={
                <ProtectedRoute>
                  <Success />
                </ProtectedRoute>
              }
            />
            <Route
              path="/change-username"
              element={
                <ProtectedRoute>
                  <ChangeUsername />
                </ProtectedRoute>
              }
            />
            <Route
              path="/change-password"
              element={
                <ProtectedRoute>
                  <ChangePassword />
                </ProtectedRoute>
              }
            />
            <Route
              path="/aboutus"
              element={
                <ProtectedRoute>
                  <AboutUs />
                </ProtectedRoute>
              }
            />
            <Route
              path="/face-registration"
              element={
                <ProtectedRoute>
                  <FaceRegistration />
                </ProtectedRoute>
              }
            />
            <Route
              path="/notification"
              element={
                <ProtectedRoute>
                  <Notification />
                </ProtectedRoute>
              }
            />
            <Route
              path="/language"
              element={
                <ProtectedRoute>
                  <Languages />
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;