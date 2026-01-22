import React from "react";
import { FcGoogle } from "react-icons/fc";

function Login() {
  const handleGoogleLogin = () => {
    window.location.href = `${import.meta.env.VITE_BACKEND_URL}/auth/google`;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4 text-center">
      <h1 className="text-4xl sm:text-3xl font-bold mb-4">Sign Up</h1>
      <h2 className="text-gray-700 text-lg sm:text-base mb-6 max-w-md">
        Welcome! Manage, Track and Grow your Gym with wellVantage
      </h2>

      <button
        onClick={handleGoogleLogin}
        className="flex items-center justify-center gap-3 py-3 px-6 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-lg sm:text-base w-full sm:w-auto"
      >
        <FcGoogle className="text-2xl" />
        Continue with Google
      </button>
    </div>
  );
}

export default Login;
