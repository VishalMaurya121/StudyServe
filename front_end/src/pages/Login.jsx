import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import logo from "../../public/studyserve.png";

import {
  Mail,
  Lock,
  LogIn,
  Loader2,
  Eye,
} from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await login(email, password);

    setLoading(false);

    if (result.success) {
      toast.success("Login successful!");
      navigate("/");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fcfbfa] px-4 py-4 sm:px-6 lg:px-8">
      {/* Soft background shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-red-50" />

        <div className="absolute -right-32 top-1/2 h-105 w-105 -translate-y-1/2 rounded-full bg-linear-to-br from-red-500 to-orange-400 opacity-95 blur-2xl" />

        <div className="absolute left-6 top-10 grid grid-cols-3 gap-3 opacity-50">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-red-300" />
          ))}
        </div>

        <div className="absolute bottom-24 left-4 h-32 w-32 rounded-full border border-red-100" />

        <div className="absolute bottom-28 right-8 h-20 w-20 rounded-full border border-white/30" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center">
        {/* Main card */}
        <div className="w-full rounded-[2.5rem] bg-white/90 px-5 py-6 shadow-[0_24px_80px_-30px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:px-8 sm:py-6 md:px-10 lg:px-14">
          
          <div className="text-center">
            <p className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Welcome Back
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-5 max-w-2xl space-y-5"
          >
            {/* Email */}
            <div>
              <label className="mb-3 block text-sm font-semibold text-slate-900">
                Email
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  type="email"
                  required
                  placeholder="please enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 w-full rounded-2xl border border-red-100 bg-white pl-14 pr-4 text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="block text-sm font-semibold text-slate-900">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-red-500 hover:text-red-600"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  type="password"
                  required
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-10 w-full rounded-2xl border border-red-100 bg-white pl-14 pr-14 text-base text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-red-400 focus:ring-4 focus:ring-red-500/10"
                />

                <Eye className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 py-1">
              <div className="h-px flex-1 bg-slate-200" />

              <span className="text-sm text-slate-400">or</span>

              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Google button */}
            <button
              type="button"
              className="flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white text-lg font-medium text-slate-900 shadow-sm transition hover:bg-slate-50"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 48 48"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill="#FFC107"
                  d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3 0 5.7 1.1 7.8 3l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.3-.4-3.5z"
                />
                <path
                  fill="#FF3D00"
                  d="M6.3 14.7l6.6 4.8C14.7 15 18.9 12 24 12c3 0 5.7 1.1 7.8 3l5.7-5.7C34.1 6.1 29.3 4 24 4c-7.7 0-14.3 4.3-17.7 10.7z"
                />
                <path
                  fill="#4CAF50"
                  d="M24 44c5.2 0 10-2 13.5-5.2l-6.2-5.2C29.3 35.1 26.8 36 24 36c-5.3 0-9.7-3.3-11.4-8l-6.5 5C9.5 39.5 16.2 44 24 44z"
                />
                <path
                  fill="#1976D2"
                  d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.1-3.3 5.5-6.1 7.1l6.2 5.2C39 37 44 31.1 44 24c0-1.3-.1-2.3-.4-3.5z"
                />
              </svg>

              Continue with Google
            </button>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-red-500 to-red-600 text-xl font-bold text-white shadow-[0_16px_30px_-12px_rgba(239,68,68,0.5)] transition-all duration-300 hover:from-red-600 hover:to-red-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  Sign In
                  <LogIn className="h-5 w-5" />
                </>
              )}
            </button>

            {/* Bottom text */}
            <p className="pt-2 text-center text-lg text-slate-500">
              Don’t have an account?{" "}
              <Link
                to="/register"
                className="font-semibold text-red-500 hover:text-red-600"
              >
                Sign Up
              </Link>
            </p>
          </form>
        </div>

     
      </div>
    </div>
  );
};

export default Login;