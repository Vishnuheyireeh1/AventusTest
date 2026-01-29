import { useContext } from "react";
import { AppConfigContext } from "../context/AppConfigContext";

const usePageConfig = (pageName) => {
  const context = useContext(AppConfigContext);

  if (!context || !context.config || !context.config.pages) {
    return null;
  }

  const name = pageName || "home";
  return context.config.pages[name] || null;
};

export default usePageConfig;