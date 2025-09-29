import React from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import logo from "../assets/signup.webp";

const Home = () => {
  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Navbar */}
    
<Navbar/>
     {/* Header */}
     <Header/>
     {/* Image */}
     <div className="w-full mt-6 flex justify-center">
       <img
         src={logo}
         alt="Welcome"
         className="w-full max-h-[80vh] object-contain md:object-cover"
       />
     </div>
   </div> 
   
  );
};

export default Home;
