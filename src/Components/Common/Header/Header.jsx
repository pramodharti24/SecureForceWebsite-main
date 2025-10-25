// src/components/common/Header/Header.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../../Context/AuthContext";
import Button from "../Button/Button";
import { Link } from "react-scroll";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-primary sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-3 text-white text-xl font-bold hover:opacity-90 transition-opacity"
          >
            {/* <img src="/logo.svg" alt="EasyPagar" className="w-8 h-8" /> */}
            <span className="hover:cursor-pointer">SECUREFORCE HRMS</span>
          </Link>

          <button
            onClick={toggleMobileMenu}
            className="text-white md:hidden focus:outline-none"
          >
            {isMobileMenuOpen ? "✖" : "☰"}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex">
            <ul className="flex items-center space-x-8">
              <li>
                <Link
                  to="Home"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="text-white font-medium hover:text-gray-200 transition-colors relative group hover:cursor-pointer"
                >
                  Home
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
              <li>
                <Link
                  to="AboutUs"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="text-white font-medium hover:text-gray-200 transition-colors relative group hover:cursor-pointer"
                >
                  About Us
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
              <li>
                <Link
                  to="Pricing"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="text-white font-medium hover:text-gray-200 transition-colors relative group hover:cursor-pointer"
                >
                  Pricing
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>

              <li>
                <Link
                  to="ContactUs"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="text-white font-medium hover:text-gray-200 transition-colors relative group hover:cursor-pointer"
                >
                  Contact Us
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
              {user && (
                <li>
                  <Link
                    to="/dashboard"
                    className="text-white font-medium hover:text-gray-200 transition-colors relative group hover:cursor-pointer"
                  >
                    Dashboard
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>

        {/* Mobile Navigation */}
        <nav
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? "max-h-96 opacity-100 pb-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg mt-2 p-2">
            <ul className="flex flex-col space-y-3">
              <li>
                <Link
                  to="Home"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="block text-white font-medium hover:text-gray-200 transition-colors py-2 px-3 rounded-md hover:bg-white hover:bg-opacity-10 hover:cursor-pointer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="Pricing"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="block text-white font-medium hover:text-gray-200 transition-colors py-2 px-3 rounded-md hover:bg-white hover:bg-opacity-10 hover:cursor-pointer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Payments
                </Link>
              </li>
              <li>
                <Link
                  to="AboutUs"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="block text-white font-medium hover:text-gray-200 transition-colors py-2 px-3 rounded-md hover:bg-white hover:bg-opacity-10 hover:cursor-pointer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="ContactUs"
                  smooth={true}
                  duration={600}
                  offset={-80}
                  className="block text-white font-medium hover:text-gray-200 transition-colors py-2 px-3 rounded-md hover:bg-white hover:bg-opacity-10 hover:cursor-pointer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact
                </Link>
              </li>
              {user && (
                <li>
                  <Link
                    to="/dashboard"
                    className="block text-white font-medium hover:text-gray-200 transition-colors py-2 px-3 rounded-md hover:bg-white hover:bg-opacity-10 hover:cursor-pointer"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Dashboard
                  </Link>
                </li>
              )}
            </ul>

            {/* Mobile Actions */}
            <div className="mt-4 pt-4 border-t border-white border-opacity-20">
              {user ? (
                <div className="flex flex-col space-y-3">
                  <span className="text-white font-medium text-center">
                    Hello, {user.name}
                  </span>
                  <Button
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 py-2 rounded-lg font-semibold transition-all duration-300"
                  >
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col space-y-2">
                  <Button
                    onClick={() => {
                      navigate("/login");
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-600 py-2 rounded-lg font-semibold transition-all duration-300"
                  >
                    Login
                  </Button>
                  <Button
                    onClick={() => {
                      navigate("/register");
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full bg-white text-blue-600 hover:bg-gray-100 py-2 rounded-lg font-semibold transition-all duration-300"
                  >
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
