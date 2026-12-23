import React, { useState, useEffect, useCallback, ReactNode } from "react";
import type { StoredUserInfo } from "../models/types";

let logoutTimer: ReturnType<typeof setTimeout>;

const AuthContext = React.createContext<{
  token: string | null | undefined;
  isLoggedIn: boolean;
  login: (token: string, expirationTime: string, userInfo: StoredUserInfo) => void;
  logout: () => void;
  userInfo: StoredUserInfo | undefined |null;
  resetUserInfo: (userInfo: StoredUserInfo) => void
}>({
  token: "",
  isLoggedIn: false,
  login: (token, expirationTime) => {},
  logout: () => {},
  userInfo: { id: "",name: "", email: "", personalNumber: "", isAdmin:false },
  resetUserInfo: (userInfo: StoredUserInfo) => {}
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
  const userInfo: StoredUserInfo | null = JSON.parse(localStorage.getItem("userInfo"));
  // console.log(userInfo);

  const remainingTime: number = calculateRemainingTime(storedExpiration || "");

  if (remainingTime <= 6000) {
    localStorage.removeItem("token");
    localStorage.removeItem("expirationTime");
    return null;
  }

  return { token: storedToken, duration: remainingTime, userInfo };
};

export const AuthContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const tokenData = retrieveStoredToken();
  
  let initialToken;
  let initialUserInfo;
  if (tokenData) {
    initialToken = tokenData.token;
    initialUserInfo = tokenData.userInfo;
  }

  const [token, setToken] = useState<string | null | undefined>(initialToken);
  const [userInfo, setUserInfo] = useState<StoredUserInfo | null | undefined>(initialUserInfo);

  const isLoggedIn = !!token;

  const logoutHandler = useCallback(() => {
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("expirationTime");

    if (logoutTimer) {
      clearTimeout(logoutTimer);
    }
  }, []);

  const logInHandler = (token: string, expirationTime: string, userInfo: StoredUserInfo) => {
    setToken(token);
    console.log(userInfo);
    setUserInfo(userInfo);
    localStorage.setItem("userInfo", JSON.stringify(userInfo));
    localStorage.setItem("token", token);
    localStorage.setItem("expirationTime", expirationTime);
    console.log(localStorage.getItem("expirationTime"));

    const remainingDuration: number = calculateRemainingTime(expirationTime);

    logoutTimer = setTimeout(logoutHandler, remainingDuration);
    console.log(remainingDuration);
    
  };

  const resetUserInfo = (userInfo:StoredUserInfo) => {
    setUserInfo(userInfo)
    localStorage.setItem("userInfo", JSON.stringify(userInfo));
  }

  useEffect(() => {
    console.log(tokenData);
    if (tokenData) {
      console.log(tokenData.duration);
      logoutTimer = setTimeout(logoutHandler, tokenData.duration);
    }
  }, [tokenData, logoutHandler]);

  return (
    <AuthContext.Provider
      value={{
        token,
        isLoggedIn,
        login: logInHandler,
        logout: logoutHandler,
        userInfo,
        resetUserInfo
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
