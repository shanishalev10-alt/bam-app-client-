import React, { useState, useEffect, useCallback, ReactNode } from "react";

let logoutTimer: ReturnType<typeof setTimeout>;

const AuthContext = React.createContext<{
  token: string |null |undefined;
  isLoggedIn: boolean;
  login: (token: string, expirationTime: string) => void;
  logout: () => void;
  createUser: (userInfo: { name: string; email: string; password: string; personalNumber: number }) => void;
}>({
  token: "",
  isLoggedIn: false,
  login: (token, expirationTime) => {},
  logout: () => {},
  createUser: (userInfo: { name: string; email: string; password: string; personalNumber: number }) => {}
});

const calculateRemainingTime = (expirationTime: string) => {
  const currentTime = new Date().getTime();
  const adjExpirationTime = new Date(expirationTime).getTime();
  
  const remainingDuration = adjExpirationTime - currentTime;
  
  return remainingDuration;
};

const retrieveStoredToken = () => {
  const storedToken: string | null = localStorage.getItem("token");
  const storedExpiration: string | null = localStorage.getItem("expirationTime");

  const remainingTime: number = calculateRemainingTime(storedExpiration || "");

  if (remainingTime <= 60) {
    localStorage.removeItem("token");
    localStorage.removeItem("expirationTime");
    return null;
  }

  return { token: storedToken, duration: remainingTime };
};

export const AuthContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const tokenData = retrieveStoredToken();

  let initialToken;
  if (tokenData) {
    initialToken = tokenData.token;
  }

  const [token, setToken] = useState<string | null | undefined>(initialToken);

  const isLoggedIn = !!token;

  const logoutHandler = useCallback(() => {
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("expirationTime");

    if (logoutTimer) {
      clearTimeout(logoutTimer);
    }
  }, []);

  const logInHandler = (token: string, expirationTime: string) => {
    setToken(token);
    localStorage.setItem("token", token);
    localStorage.setItem("expirationTime", expirationTime);
    console.log(localStorage.getItem("expirationTime"));

    const remainingDuration: number = calculateRemainingTime(expirationTime);

    logoutTimer = setTimeout(logoutHandler, remainingDuration);
    console.log(remainingDuration);
  };

  useEffect(() => {
    if (tokenData) {
      logoutTimer = setTimeout(logoutHandler, tokenData.duration);
    }
  }, [tokenData, logoutHandler]);

  const valueObj: {
    token: string | null | undefined;
    isLoggedIn: boolean;
    login: (token: string, expirationTime: string) => void;
    logout: () => void;
    createUser: (userInfo: { name: string; email: string; password: string; personalNumber: number }) => void;
  } = { token, isLoggedIn, login: logInHandler, logout: logoutHandler, createUser };

  return <AuthContext.Provider value={valueObj}>{children}</AuthContext.Provider>;
};

export default AuthContext;
