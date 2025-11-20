import React, { useState } from "react";
import api from "../api/client";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError(null);

    try {
      if (isRegister) {
        const res = await api.post("/auth/register", form);
        localStorage.setItem("token", res.data.token);
      } else {
        const res = await api.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
        localStorage.setItem("token", res.data.token);
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.msg || "Something went wrong");
    }
  }

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 
                    flex justify-center items-center px-4"
    >
      <div
        className="w-full max-w-md p-8 rounded-2xl 
                      bg-gray-900/60 backdrop-blur-xl 
                      border border-gray-700/50 shadow-xl shadow-black/50"
      >
        <h2
          className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 
                       bg-clip-text text-transparent text-center"
        >
          {isRegister ? "Create Account" : "Welcome Back"}
        </h2>

        {error && (
          <div
            className="bg-red-900/40 border border-red-700 text-red-300 
                          p-3 rounded mb-4 text-sm"
          >
            {error}
          </div>
        )}

        <form className="space-y-5" onSubmit={submit}>
          {isRegister && (
            <div>
              <label className="text-sm text-gray-300 font-medium">Name</label>
              <input
                className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-800/60 text-gray-200
                           border border-gray-700 focus:border-purple-500 
                           focus:ring-2 focus:ring-purple-600 outline-none transition"
                placeholder="John Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
          )}

          <div>
            <label className="text-sm text-gray-300 font-medium">Email</label>
            <input
              type="email"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-800/60 text-gray-200
                         border border-gray-700 focus:border-purple-500 
                         focus:ring-2 focus:ring-purple-600 outline-none transition"
              placeholder="example@gmail.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div>
            <label className="text-sm text-gray-300 font-medium">
              Password
            </label>
            <input
              type="password"
              className="w-full mt-1 px-4 py-3 rounded-xl bg-gray-800/60 text-gray-200
                         border border-gray-700 focus:border-blue-500 
                         focus:ring-2 focus:ring-blue-600 outline-none transition"
              placeholder="********"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <button
            className="w-full py-3 rounded-xl font-semibold text-white
                             bg-gradient-to-r from-purple-600 to-blue-600 
                             hover:opacity-90 active:scale-95 transition-all shadow-lg
                             shadow-purple-900/40"
          >
            {isRegister ? "Create Account" : "Login"}
          </button>
        </form>

        <p className="text-center text-sm mt-5 text-gray-400">
          {isRegister ? (
            <>
              Already have an account?
              <button
                onClick={() => setIsRegister(false)}
                className="text-blue-400 font-medium ml-1 hover:text-blue-300 transition"
              >
                Login
              </button>
            </>
          ) : (
            <>
              New here?
              <button
                onClick={() => setIsRegister(true)}
                className="text-purple-400 font-medium ml-1 hover:text-purple-300 transition"
              >
                Create Account
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
