import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-hot-toast";

import {
  Mail,
  Lock,
  User,
  UserPlus,
  Loader2,
  GraduationCap,
  Trophy,
  ShieldCheck,
} from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const result = await register(formData);

    setLoading(false);

    if (result.success) {
      toast.success("Registration successful!");
      navigate("/");
    } else {
      toast.error(result.message);
    }
  };

  const features = [
    {
      icon: GraduationCap,
      title: "Expert Instructors",
      desc: "Learn from industry experts",
    },
    {
      icon: Trophy,
      title: "Practical Learning",
      desc: "Build real-world projects",
    },
    {
      icon: ShieldCheck,
      title: "Secure & Reliable",
      desc: "Your data is always safe",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#fcfbfa] px-4 py-6 sm:px-6 lg:px-8">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-red-50" />

        <div className="absolute -right-32 top-1/2 h-[340px] w-[340px] -translate-y-1/2 rounded-full bg-gradient-to-br from-red-500 to-orange-400 opacity-90 blur-2xl" />

        <div className="absolute left-6 top-8 grid grid-cols-3 gap-3 opacity-40">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-red-300" />
          ))}
        </div>

        <div className="absolute bottom-20 left-4 h-24 w-24 rounded-full border border-red-100" />

        <div className="absolute bottom-24 right-8 h-16 w-16 rounded-full border border-white/30" />
      </div>

      {/* Main */}
      <div className="relative z-10 mx-auto flex min-h-[90vh] max-w-xl items-center justify-center">
        {/* Card */}
        <div className="w-full max-w-3xl rounded-[2.5rem] border border-white/70 bg-white/90 px-6 py-8 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:px-10 sm:py-5 md:px-14">
          {/* Heading */}
          <div className="text-center">
            <h2 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Create Account
            </h2>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-4 max-w-2xl space-y-5"
          >
            {/* Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Full Name
              </label>

              <div className="relative">
                <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="h-10 w-full rounded-2xl border border-slate-200 bg-slate-50/80 pl-12 pr-4 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-500/10 sm:text-base"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Email
              </label>

              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  name="email"
                  type="email"
                  required
                  placeholder="Please enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="h-10 w-full rounded-2xl border border-slate-200 bg-slate-50/80 pl-12 pr-4 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-500/10 sm:text-base"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Password
              </label>

              <div className="relative">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

                <input
                  name="password"
                  type="password"
                  required
                  minLength={6}
                  placeholder="Minimum 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  className="h-10 w-full rounded-2xl border border-slate-200 bg-slate-50/80 pl-12 pr-4 text-sm text-slate-900 outline-none transition-all duration-300 placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-500/10 sm:text-base"
                />
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-900">
                Account Type
              </label>

              <div className="relative">
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="h-10 w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50/80 px-4 pr-12 text-sm text-slate-900 outline-none transition-all duration-300 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-500/10 sm:text-base"
                >
                  <option value="student">Student - I want to learn</option>

                  <option value="instructor">
                    Instructor - I want to teach
                  </option>
                </select>

                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
                  <svg
                    className="h-5 w-5 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-15 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 text-lg font-bold text-white shadow-[0_18px_40px_-15px_rgba(239,68,68,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:from-red-600 hover:to-red-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  Create Account
                  <UserPlus className="h-4 w-4" />
                </>
              )}
            </button>

            {/* Footer */}
            <p className="pt-1 text-center text-sm text-slate-500 sm:text-base">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-red-500 transition hover:text-red-600"
              >
                Sign In
              </Link>
            </p>
          </form>
        
        </div>
        
      </div>
        {/* Bottom features */}
          <div className="mt-10 grid w-full max-w-5xl mx-auto grid-cols-1 gap-6 sm:grid-cols-3">
            {features.map((item, index) => (
              <div
                key={index}
                className="rounded-3xl bg-white/70 p-6 text-center shadow-sm backdrop-blur-md"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                  <item.icon size={28} />
                </div>

                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
    </div>
  );
};

export default Register;
