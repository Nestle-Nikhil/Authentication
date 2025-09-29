import React, { useContext, useEffect, useRef } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import picture from "../assets/login.webp";

const EmailVerify = () => {
  axios.defaults.withCredentials = true;
  const { backendUrl, isLoggedin, userData, getUserData } =
    useContext(AppContext);
  const navigate = useNavigate();

  const inputRefs = useRef([]);

  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };
  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text");
    const pasteArray = paste.split("");
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const otpArray = inputRefs.current.map((e) => e.value);
      const otp = otpArray.join("");
      const { data } = await axios.post(`${backendUrl}/api/auth/verify-account`, {
        otp,
      });
      if (data.success) {
        toast.success(data.message);
        getUserData();
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isLoggedin && userData && userData.isAccountVerified) {
      navigate("/home");
    }
  }, [isLoggedin, userData]);

  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen px-4 gap-6 bg-gray-100">
      {/* Image on left for desktop, bottom for mobile */}
      <div className="order-2 md:order-1 w-full md:w-1/3 h-64 md:h-[800px]">
        <img
          src={picture}
          alt="Email Verification"
          className="w-full h-full object-contain md:object-cover rounded-lg shadow-md"
        />
      </div>

      {/* OTP Form on right for desktop, top for mobile */}
      <form
        onSubmit={onSubmitHandler}
        className="order-1 md:order-2 bg-white border border-black p-6 sm:p-8 rounded-lg shadow-lg w-full sm:w-96 text-sm flex flex-col items-center"
      >
        <h1 className="text-black text-2xl sm:text-3xl font-semibold text-center mb-4">
          Email Verify OTP
        </h1>
        <p className="text-center mb-6 text-black font-serif text-base sm:text-xl">
          Enter the 6-digit code sent to your email id.
        </p>

        <div
          className="flex flex-wrap justify-between mb-6 gap-2"
          onPaste={handlePaste}
        >
          {Array(6)
            .fill(0)
            .map((_, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                required
                className="w-12 h-12 sm:w-14 sm:h-14 bg-blue-600 text-white text-center text-xl rounded-md"
                ref={(e) => (inputRefs.current[index] = e)}
                onInput={(e) => handleInput(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
              />
            ))}
        </div>

        <button className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-900 text-white rounded-full text-base sm:text-lg">
          Verify Email
        </button>
      </form>
    </div>
  );
};

export default EmailVerify;
