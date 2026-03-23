import './App.css';
import React, { Suspense } from "react";
import { BrowserRouter as Router } from "react-router-dom";
import RoutesData from "./routes/RoutesData";
import { AuthProvider } from "./context/AuthContext"; // ✅ import
import "./i18n/index";

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AuthProvider>
        <Router>
           <RoutesData />
        </Router>
      </AuthProvider>
    </Suspense>
  );
}

export default App;