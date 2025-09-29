
import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Header = () => {
  const { userData } = useContext(AppContext);

  return (
    <header className="mt-10 sm:mt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-gray-800">
      {/* Greeting */}
      <h1 className="flex items-start gap-2 text-2xl sm:text-3xl md:text-4xl font-extrabold text-center sm:text-left">
        Hey {userData ? userData.name : "Developer"} 🚀
      </h1>

      {/* Sub-heading */}
      <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-semibold text-center sm:text-left">
        Welcome to our app
      </h2>

      {/* Description */}
      <p className="mt-2 text-base sm:text-lg md:text-xl font-serif text-center sm:text-left">
        Let's Start Create Our MERN Authenticate Web Page
      </p>

      {/* CTA Button */}
      <button className="mt-6 sm:mt-8 border border-gray-500 bg-green-600 text-white rounded-full px-6 sm:px-8 py-2 sm:py-3 hover:bg-black transition-all font-bold flex items-center justify-center sm:justify-start mx-auto sm:mx-0">
        Get Started
      </button>
    </header>
  );
};

export default Header;

