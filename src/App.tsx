import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainControlPage from "@/pages/MainControlPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainControlPage />} />
      </Routes>
    </Router>
  );
}
