import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import * as api from "../../../api/api";

export function useAuth() {
  const [currentUser, setCurrentUser] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isTokenCheckDone, setIsTokenCheckDone] = useState(false);
  const [authError, setAuthError] = useState("");

  const navigate = useNavigate();

  const handleTokenCheck = useCallback(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) {
      api
        .getCurrentUser(jwt)
        .then((res) => {
          if (res) {
            setIsLoggedIn(true);
            setCurrentUser(res);
          }
        })
        .catch(() => {
          localStorage.removeItem("jwt");
        })
        .finally(() => setIsTokenCheckDone(true));
    } else {
      setIsTokenCheckDone(true);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    handleTokenCheck();
  }, [handleTokenCheck]);

  const handleRegistration = (name, email, password) => {
    api
      .signup(name, email, password)
      .then((res) => {
        if (res) {
          navigate("/signin");
        }
      })
      .catch(() => {
        setAuthError("Error en el registro");
      });
  };

  const handleLogin = (email, password) => {
    return api
      .signin(email, password)
      .then((data) => {
        if (data.token) {
          localStorage.setItem("jwt", data.token);
          setIsLoggedIn(true);
          navigate("/");
          handleTokenCheck();
        }
      })
      .catch(() => {
        setAuthError("Error al iniciar sesión");
      });
  };

  const handleLogout = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    setCurrentUser({});
    navigate("/signin");
  };

  return {
    authError,
    currentUser,
    isLoggedIn,
    isTokenCheckDone,
    handleRegistration,
    handleLogin,
    handleTokenCheck,
    handleLogout,
  };
}
