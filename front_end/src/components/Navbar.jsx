import React, { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight, Home, BookOpen, Users, Info, Phone, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

const logo = '/studyserve.png';

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const role=user?.role;
   const labelMas=(role=='instructor')?'My uploads':'My Batches';
    const pathMas=(role=='instructor')?'/my-uploads':'/my-batches';
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };
 
  const links = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Courses', path: '/courses', icon: BookOpen },
    { label: labelMas, path: pathMas, icon: Users },
    { label: 'About', path: '/about', icon: Info },
    { label: 'Contact', path: '/contact', icon: Phone },
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col bg-linear-to-br from-red-100/40 to-rose-100/40">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2' : 'pt-2'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4  sm:px-6 lg:px-8">
          <nav
            className={`flex items-center justify-between rounded-2xl px-6 py-3 transition-all duration-300 border border-gray-300 ${
              scrolled
                ? 'glass-premium shadow-[0_8px_30px_rgb(0,0,0,0.08)]'
                : 'bg-transparent'
            }`}
          >
            {/* Logo */}
            <Link to="/" className="group flex items-center gap-3 relative z-10">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-red-500 to-red-700 shadow-lg shadow-red-200 transition-transform duration-300 group-hover:scale-105">
                <img src={logo} alt="StudyServe Logo" className="h-8 w-8 object-contain rounded-full" />
              </div>
              <div className="leading-tight">
                <h1 className="text-xl font-black tracking-tight text-slate-900">
                  StudyServe<span className="text-red-600">.</span>
                </h1>
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-slate-500">
                  Limitless Learning
                </p>
              </div>
            </Link>

            {/* Desktop nav */}
            <div className="hidden items-center gap-2 md:flex">
              {links.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className="relative px-4 py-2 text-sm font-bold transition-colors"
                  >
                    <span className={`relative z-10 ${active ? 'text-red-600' : 'text-slate-700 hover:text-slate-900'}`}>
                      {link.label}
                    </span>
                    {active && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute inset-0 rounded-lg bg-red-100"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Desktop buttons */}
            <div className="hidden items-center gap-4 md:flex relative z-10">
              {user ? (
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 rounded-full bg-white px-4 py-1.5 border border-slate-200 shadow-sm">
                    <div className="h-8 w-8 rounded-full bg-red-50 flex items-center justify-center">
                      <User size={16} className="text-red-600" />
                    </div>
                    <span className="text-sm font-bold text-slate-700">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-500 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all duration-300 shadow-sm"
                    title="Sign Out"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors px-4 py-2"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="btn-primary py-2.5 px-6 text-sm"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-700 shadow-sm transition hover:text-red-600 md:hidden relative z-10"
              aria-label="Open sidebar"
            >
              <Menu size={20} />
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile sidebar overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm md:hidden"
              onClick={() => setIsSidebarOpen(false)}
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="fixed left-0 top-0 bottom-0 z-60 w-[85%] max-w-sm bg-white shadow-2xl flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                <Link to="/" className="flex items-center gap-3" onClick={() => setIsSidebarOpen(false)}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-red-500 to-red-700 shadow-lg shadow-red-200">
                    <img src={logo} alt="StudyServe Logo" className="h-6 w-6 object-contain rounded-full" />
                  </div>
                  <div>
                    <p className="text-lg font-black text-slate-900 tracking-tight">StudyServe<span className="text-red-600">.</span></p>
                  </div>
                </Link>
                <button
                  onClick={() => setIsSidebarOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                  aria-label="Close sidebar"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-6">
                <nav className="space-y-1">
                  {links.map((link) => {
                    const Icon = link.icon;
                    const active = isActive(link.path);
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={() => setIsSidebarOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-4 py-4 transition-all ${
                          active
                            ? 'bg-red-50 text-red-600 font-bold'
                            : 'text-slate-600 font-semibold hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon size={18} className={active ? 'text-red-600' : 'text-slate-400'} />
                          <span>{link.label}</span>
                        </div>
                        <ChevronRight size={16} className="text-slate-300" />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-slate-100 p-6 bg-slate-50">
                {user ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 rounded-xl bg-white p-3 border border-slate-200 shadow-sm">
                      <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center">
                        <User size={20} className="text-red-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setIsSidebarOpen(false);
                        handleLogout();
                      }}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors shadow-sm"
                    >
                      <LogOut size={18} />
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <div className="grid gap-3">
                    <Link
                      to="/login"
                      onClick={() => setIsSidebarOpen(false)}
                      className="w-full flex justify-center rounded-xl bg-white border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setIsSidebarOpen(false)}
                      className="btn-primary w-full"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 flex flex-col pt-24">
        <Outlet />
      </main>
    </div>
  );
};

export default Navbar;