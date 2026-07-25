import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 to-gray-300 px-4">
      <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-xl">
        <form className="flex flex-col items-center gap-5">
          <h2 className="text-3xl font-bold text-blue-500">
            CollabSpace
          </h2>

          <h1 className="text-xl font-semibold text-gray-600">
            Login to your account
          </h1>

          <input
            type="email"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200"
            placeholder="Email"
          />

          <input
            type="password"
            className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-200"
            placeholder="Password"
          />

          <button className="w-full bg-blue-700 hover:bg-blue-900 text-white py-3 rounded-lg font-semibold transition">
            Login
          </button>

          <p>
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;