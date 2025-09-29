import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData, backendUrl, setUserData, setIsLoggedin } =
    useContext(AppContext);

  const [dropdownOpen, setDropdownOpen] = useState(false); // state for dropdown

  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(
        backendUrl + "/api/auth/send-verify-otp"
      );
      if (data.success) {
        navigate("/email-verify");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUrl + "/api/auth/logout");
      if (data.success) {
        setIsLoggedin(false);
        setUserData(false);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 py-3">
        <h1
          onClick={() => navigate("/home")}
          className="text-lg sm:text-xl font-bold cursor-pointer text-violet-800"
        >
          MyApp
        </h1>

        {userData ? (
          <div className="relative">
            {/* Avatar */}
            <div
              className="w-9 h-9 sm:w-10 sm:h-10 flex justify-center items-center rounded-full bg-blue-500 text-white font-semibold cursor-pointer"
              onClick={() => setDropdownOpen(!dropdownOpen)} // toggle on click
            >
              {userData.name[0].toUpperCase()}
            </div>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute top-12 right-0 z-20 bg-white shadow-lg rounded-lg w-40">
                <ul className="list-none m-0 p-2 text-sm sm:text-base text-gray-700">
                  {!userData.isAccountVerified && (
                    <li
                      onClick={sendVerificationOtp}
                      className="py-2 px-3 hover:bg-gray-100 cursor-pointer rounded"
                    >
                      Verify email
                    </li>
                  )}
                  <li
                    onClick={logout}
                    className="py-2 px-3 hover:bg-gray-100 cursor-pointer rounded"
                  >
                    Logout
                  </li>
                </ul>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="px-4 sm:px-6 py-1.5 sm:py-2 border border-violet-900 rounded-full text-sm sm:text-base text-violet-900 hover:bg-violet-900 hover:text-white transition"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
