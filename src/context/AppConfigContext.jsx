import React, { createContext, useState, useEffect } from "react";
import { appConfig } from "../config/appConfig";

export const AppConfigContext = createContext();

export const AppConfigProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  const value = {
    config: appConfig,
    data: appConfig.data,
    theme,
    setTheme,
  };

  return (
    <AppConfigContext.Provider value={value}>
      {children}
    </AppConfigContext.Provider>
  );
};