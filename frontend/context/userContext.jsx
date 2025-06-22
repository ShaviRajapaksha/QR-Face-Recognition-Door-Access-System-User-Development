import { useAuthContext } from "@asgardeo/auth-react";
import { useEffect, useState } from "react";

export const useAuth = () => {
  const {
    state: { isAuthenticated, username, idTokenPayload },
    signIn,
    signOut,
    getAccessToken,
    getDecodedIDToken
  } = useAuthContext();

  const [role, setRole] = useState([]);
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null); // Simulate your original `user`

  useEffect(() => {
    if (isAuthenticated) {
      getAccessToken()
        .then(setToken)
        .catch(console.error);

      getDecodedIDToken().then((decoded) => {
        console.log("Decoded ID Token:", decoded);
        const extractedRole = decoded?.roles || decoded?.["http://wso2.org/claims/role"] || [];
        setRole(Array.isArray(extractedRole) ? extractedRole : [extractedRole]);

        setUser({
          username: decoded?.preferred_username || decoded?.sub,
          email: decoded?.email,
          roles: extractedRole,
        });
      });
    }
  }, [isAuthenticated]);

  const login = async () => await signIn();
  const logout = async () => await signOut();

  return { isAuthenticated, username, role, token, login, logout, user };
};
