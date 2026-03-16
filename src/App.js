import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import EmployeesPage from "./pages/EmployeesPage";
import StudentsPage from "./pages/StudentsPage";
import Settings from "./pages/Settings";

function App() {
  return (
    <Router>
      <Header />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", width: "100%" }}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </div>

      <Footer />
    </Router>
  );
}

export default App;