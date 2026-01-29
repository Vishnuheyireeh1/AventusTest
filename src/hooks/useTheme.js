import { useContext } from "react";
import { AppConfigContext } from "../context/AppConfigContext";

// Hook 1: Accessing Config & Data
export const useConfig = () => {
  const context = useContext(AppConfigContext);
  if (!context) throw new Error("useConfig must be used within AppConfigProvider");
  return context;
};

// Hook 2: Encapsulated Theme Logic
export const useTheme = () => {
  const { theme, setTheme } = useConfig();
  
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return { theme, toggleTheme };
};