import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import DynamicPage from "./pages/DynamicPage";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to="/home" />} />

        {/* Dynamic pages */}
        <Route path="/:page" element={<DynamicPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
