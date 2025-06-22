import { useAuth } from "../../context/userContext";
import { Navigate } from "react-router-dom";
import { ThreeDots } from "react-loader-spinner";
import BottomNavigation from "./BottomNavigation";

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, role, user } = useAuth();

  if (user === null && !isAuthenticated) {
    return (
      <div className="flex justify-center items-center min-h-screen dark:bg-slate-600">
        <ThreeDots height="80" width="80" radius="9" color="#2564e9" visible={true} />
      </div>
    );
  }

  // If not logged in
  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }

  // If roles are specified and don't match
  if (allowedRoles && !allowedRoles.some(r => role.includes(r))) {
    return <Navigate to="/unauthorized" />;
  }

  return (
    <div>
      <div className="pb-12 flex justify-center min-h-screen bg-gray-50 dark:bg-slate-600">
        <div className="bg-white shadow-md rounded-md p-8 w-full max-w-md dark:bg-slate-800">
          {children}
        </div>
      </div>
      <BottomNavigation />
    </div>
  );
};

export default ProtectedRoute;
