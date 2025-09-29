import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { AppContext } from "../context/AppContext";
import copy from "../assets/copy.jpg";
import image from "../assets/image.png";

const Login = () => {
  const navigate = useNavigate();
  const { backendUrl, setIsLoggedin, getUserData } = useContext(AppContext);

  const [state, setState] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      axios.defaults.withCredentials = true;

      if (state === "Sign Up") {
        const { data } = await axios.post(`${backendUrl}/api/auth/register`, {
          name,
          email,
          password,
        });
        if (data.success) {
          setIsLoggedin(true);
          getUserData();
          navigate("/");
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(`${backendUrl}/api/auth/login`, {
          email,
          password,
        });
        if (data.success) {
          setIsLoggedin(true);
          getUserData();
          navigate("/");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen px-4 gap-6">
      {/* Left Image */}
      <div className="w-full md:w-1/3 h-64 md:h-[800px]">
        <img
          src={copy}
          alt="Left"
          className="w-full h-full object-contain md:object-cover rounded-lg shadow-md"
        />
      </div>

      {/* Form */}
      <div className="w-full sm:w-96 md:w-2/5 bg-cyan-600 p-6 sm:p-10 rounded-lg shadow-lg text-indigo-300 text-sm">
        <h2 className="text-2xl sm:text-3xl font-serif text-white text-center mb-3">
          {state === "Sign Up" ? "Create Account" : "Login"}
        </h2>
        <p className="text-center text-base sm:text-xl mb-6 font-bold text-black">
          {state === "Sign Up"
            ? "Create your Account"
            : "Login to your account"}
        </p>

        <form onSubmit={onSubmitHandler} className="space-y-4">
          {state === "Sign Up" && (
            <div className="flex items-center gap-3">
              <input
                onChange={(e) => setName(e.target.value)}
                type="text"
                className="bg-white w-full p-2 rounded-md border text-black font-bold"
                placeholder="Enter Your Name"
                required
              />
            </div>
          )}

          <div className="flex items-center gap-3">
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              name="email"
              type="email"
              className="bg-white w-full p-2 rounded-md border text-black font-bold"
              placeholder="Email id"
              required
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              name="password"
              type="password"
              className="bg-white w-full p-2 rounded-md border text-black font-bold"
              placeholder="Password"
              required
            />
          </div>

          <p
            onClick={() => navigate("/reset-password")}
            className="text-white font-serif text-sm sm:text-base cursor-pointer text-right"
          >
            Forgot password?
          </p>

          <button
            type="submit"
            className="w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-bold text-base sm:text-lg"
          >
            {state}
          </button>
        </form>

        {state === "Sign Up" ? (
          <p className="text-black text-center mt-4 font-sans">
            Already have an account?{" "}
            <span
              onClick={() => setState("Login")}
              className="text-white cursor-pointer underline font-medium"
            >
              Login here
            </span>
          </p>
        ) : (
          <p className="text-gray-400 text-center text-xs sm:text-sm mt-4">
            Don&apos;t have an account?{" "}
            <span
              onClick={() => setState("Sign Up")}
              className="text-blue-400 cursor-pointer underline"
            >
              Sign Up
            </span>
          </p>
        )}
      </div>

      {/* Right Image */}
      <div className="w-full md:w-1/3 h-64 md:h-[800px]">
        <img
          src={image}
          alt="Right"
          className="w-full h-full object-contain md:object-cover rounded-lg shadow-md"
        />
      </div>
    </div>
  );
};

export default Login;
