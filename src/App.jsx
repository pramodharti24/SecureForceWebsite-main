import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Header from "./Components/Common/Header/Header";
import Footer from "./Components/Common/Footer/Footer";
import SignupModal from "./Components/Auth/SignupModal";
import Home from "./Pages/Home";
import PaymentStatusPage from "./Pages/PaymentStatusPage";

// import Dashboard from './pages/Dashboard';
// import Payments from './pages/Payments';
// import About from './pages/About';
// import Contact from './pages/Contact';
// Refs={(aboutUsRef, pricingRef)}
import "./index.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/payment-status" element={<PaymentStatusPage />} />
              {/* <Route path="/SignUp" element={<SignupModal />} /> */}
              {/* <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} /> */}
            </Routes>
          </main>
          {/* <Footer /> */}
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
