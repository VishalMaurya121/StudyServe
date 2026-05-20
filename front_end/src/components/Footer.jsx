import React from "react";
import { Link } from "react-router-dom";
import { BookOpen, Mail } from "lucide-react";
import { motion } from "framer-motion";
import {
  FaTwitter,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

const logo = '/studyserve.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com", label: "GitHub" },
    { icon: FaLinkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
    { icon: FaFacebook, href: "https://www.facebook.com", label: "Facebook" },
    { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
  ];

  const platformLinks = [
    { name: "Browse Courses", to: "/courses" },
    { name: "My Batches", to: "/my-batches" },
    { name: "About Us", to: "/about" },
    { name: "Contact", to: "/contact" },
  ];

  const companyLinks = [
    { name: "Register", to: "/register" },
    { name: "Login", to: "/login" },
    { name: "About Us", to: "/about" },
    { name: "Contact", to: "/contact" },
  ];

  const legalLinks = [
    { name: "Privacy", href: "#" },
    { name: "Terms", href: "#" },
    { name: "Cookies", href: "#" },
  ];

  return (
    <footer className="relative bg-slate-950 text-slate-400 overflow-hidden">
      {/* Decorative Top Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-red-600 via-rose-500 to-orange-500 opacity-80" />
      
      {/* Ambient Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-red-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Mission (Spans 4 columns on large screens) */}
          <div className="lg:col-span-4 pr-4">
            <Link to="/" className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-red-500 to-red-700 shadow-lg shadow-red-900/40">
                <img src={logo} alt="StudyServe Logo" className="h-7 w-7 object-contain brightness-0 invert" />
              </div>
              <h2 className="text-2xl font-black tracking-tight text-white">
                StudyServe<span className="text-red-500">.</span>
              </h2>
            </Link>

            <p className="mb-8 max-w-sm text-sm leading-relaxed text-slate-400">
              Empowering the next generation of creators, builders, and thinkers
              through focused, industry-led learning experiences. Elevate your potential today.
            </p>

            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-400 transition-colors hover:border-red-500 hover:text-red-400 hover:bg-slate-800"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-2">
            <h4 className="mb-6 text-sm font-black uppercase tracking-widest text-slate-100">
              Platform
            </h4>
            <ul className="space-y-4">
              {platformLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.to}
                    className="group flex items-center gap-2 text-sm font-semibold text-slate-400 transition-colors hover:text-red-400"
                  >
                    <span className="relative overflow-hidden">
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
                        {item.name}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-6 text-sm font-black uppercase tracking-widest text-slate-100">
              Company
            </h4>
            <ul className="space-y-4">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.to}
                    className="group flex items-center gap-2 text-sm font-semibold text-slate-400 transition-colors hover:text-red-400"
                  >
                    <span className="relative overflow-hidden">
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">
                        {item.name}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter (Spans 4 columns) */}
          <div className="lg:col-span-4">
            <h4 className="mb-6 text-sm font-black uppercase tracking-widest text-slate-100 flex items-center gap-2">
              <Mail size={16} className="text-red-500" />
              Stay Updated
            </h4>
            <p className="mb-6 text-sm text-slate-400 leading-relaxed">
              Get the latest course updates, career tips, and exclusive offers delivered directly to your
              inbox.
            </p>

            <form className="relative group">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email address"
                className="w-full rounded-2xl border border-slate-800 bg-slate-900/50 pl-5 pr-32 py-4 text-sm font-medium text-white placeholder-slate-500 outline-none transition-all focus:border-red-500 focus:bg-slate-900 focus:ring-1 focus:ring-red-500/50"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 bottom-1.5 rounded-xl bg-linear-to-r from-red-600 to-rose-600 px-5 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg hover:shadow-red-900/50 active:scale-[0.97] flex items-center justify-center gap-2 group-hover:from-red-500 group-hover:to-rose-500"
              >
                <span>Subscribe</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-slate-800/50 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-8 sm:px-6 md:flex-row lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            © {currentYear} StudyServe Inc. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-8">
            {legalLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-xs font-semibold uppercase tracking-widest text-slate-500 transition-colors hover:text-slate-300"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;