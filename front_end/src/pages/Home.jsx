import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import image from "../assets/hero.png";
import {
  ArrowRight,
  Star,
  Users,
  Trophy,
  Zap,
  BookOpen,
  Clock,
  PlayCircle,
  ShieldCheck,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Megaphone,
} from "lucide-react";

import Footer from "../components/Footer";
import { courseAPI } from "../utils/api";

const Home = () => {
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await courseAPI.getAll();

        if (response?.data?.success) {
          setFeaturedCourses(response.data.data.slice(0, 6));
        }
      } catch (error) {
        console.error("Failed to fetch courses", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
    window.scrollTo(0, 0);
  }, []);

  const ads = [
    {
      id: 1,
      badge: "New Launch",
      title: "Master job-ready skills with guided learning paths",
      desc: "Structured programs, practical projects, and mentor-backed growth for modern learners.",
      cta: "Explore Courses",
      link: "/courses",
      bg: "from-red-600 via-rose-600 to-orange-500",
    },
    {
      id: 2,
      badge: "Limited Offer",
      title: "Get access to premium learning at student-friendly pricing",
      desc: "Build strong fundamentals and practical confidence with curated courses across top domains.",
      cta: "View Plans",
      link: "/courses",
      bg: "from-slate-950 via-slate-900 to-red-700",
    },
    {
      id: 3,
      badge: "Mentor Support",
      title: "Learn faster with feedback, support, and real project practice",
      desc: "Stay consistent with course roadmaps, hands-on work, and community-driven motivation.",
      cta: "Start Learning",
      link: "/register",
      bg: "from-rose-600 via-red-600 to-orange-500",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % ads.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [ads.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % ads.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + ads.length) % ads.length);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 18, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 110,
      },
    },
  };

  const stats = [
    { icon: Users, label: "Active Learners", value: "50K+" },
    { icon: BookOpen, label: "Courses Available", value: "500+" },
    { icon: Trophy, label: "Success Rate", value: "95%" },
    { icon: Clock, label: "Learning Hours", value: "100K+" },
  ];

  const features = [
    {
      icon: Zap,
      title: "Fast-Track Learning",
      description:
        "A focused curriculum designed to help you build real skills without wasting time.",
    },
    {
      icon: ShieldCheck,
      title: "Industry Validated",
      description:
        "Courses shaped with practical learning goals so the content stays relevant.",
    },
    {
      icon: Users,
      title: "Mentorship & Support",
      description:
        "Get guidance, feedback, and community support while you learn.",
    },
  ];

  return (
    <div className="w-full overflow-hidden bg-[#fcfbf8] text-slate-900 selection:bg-red-100 selection:text-red-900">

      {/* HERO */}
      <section className="relative overflow-hidden pt-16 pb-18 lg:pt-12 lg:pb-22">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-red-100/60 blur-3xl" />
          <div className="absolute -top-24 left-0 h-72 w-72 rounded-full bg-rose-100/50 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-100/40 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="mx-auto"
          >
            <motion.span
              variants={itemVariants}
              className="inline-flex rounded-full border border-red-100 bg-white/90 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-red-600 shadow-sm"
            >
              Smart Learning Platform
            </motion.span>

            <motion.h1
              variants={itemVariants}
              className="mt-6 text-4xl font-black leading-[1.02] tracking-tight text-slate-950 sm:text-5xl lg:text-7xl"
            >
              Master New Skills
              <br />
              <span className="relative inline-block px-2 text-slate-950">
                With Purpose.
                <span className="absolute left-1/2 top-full mt-2 h-3 w-[78%] -translate-x-1/2 rounded-full bg-red-500/30 blur-md" />
                <span className="absolute left-1/2 top-full mt-3 h-[6px] w-[62%] -translate-x-1/2 rounded-full bg-gradient-to-r from-red-300 via-red-500 to-red-300 opacity-90" />
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mx-auto mt-8 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg"
            >
              Discover structured courses, mentor-backed guidance, and
              project-based learning designed to help you grow with clarity,
              confidence, and real-world skills.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap"
            >
              <Link
                to="/courses"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-7 py-4 text-sm font-bold text-white shadow-[0_16px_35px_-14px_rgba(220,38,38,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-red-700"
              >
                Start Learning Now
                <ArrowRight size={18} />
              </Link>

              <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-slate-900 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-red-200 hover:text-red-600">
                <PlayCircle size={18} />
                View Curriculum
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* HERO IMAGE SECTION */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2.5rem] bg-red-200/25 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/90 shadow-[0_30px_80px_-32px_rgba(15,23,42,0.22)] ring-1 ring-slate-100">
              <img
                src={image}
                alt="Students learning"
                className="h-80 w-full object-contain bg-gradient-to-b from-white to-red-50/30 sm:h-[450px] lg:h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/10 via-transparent to-transparent" />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute left-2 bottom-4 hidden rounded-2xl border border-white/90 bg-white/95 px-5 py-4 shadow-lg shadow-slate-200/50 backdrop-blur sm:block lg:left-6 lg:bottom-8"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Trophy size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Success Rate
                  </p>
                  <p className="text-xl font-black text-slate-950">98.2%</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute right-2 top-4 hidden rounded-2xl border border-white/90 bg-white/95 px-5 py-4 shadow-lg shadow-slate-200/50 backdrop-blur sm:block lg:right-6 lg:top-8"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-600">
                  <Zap size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Fast Learning
                  </p>
                  <p className="text-xl font-black text-slate-950">
                    Interactive
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ADVERTISEMENT SLIDER */}
      <section className="px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={ads[currentSlide].id}
                initial={{ opacity: 0, x: 70 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -70 }}
                transition={{ duration: 0.55, ease: "easeInOut" }}
                className={`relative min-h-[280px] overflow-hidden rounded-[2rem] bg-gradient-to-r ${ads[currentSlide].bg} p-8 text-white shadow-[0_25px_60px_-25px_rgba(15,23,42,0.35)] sm:p-10 lg:min-h-[320px] lg:p-14`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_30%)]" />
                <div className="relative grid items-center gap-8 lg:grid-cols-2">
                  <div className="max-w-xl">
                    <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
                      {ads[currentSlide].badge}
                    </span>

                    <h2 className="mt-5 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                      {ads[currentSlide].title}
                    </h2>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-white/85 sm:text-base">
                      {ads[currentSlide].desc}
                    </p>

                    <Link
                      to={ads[currentSlide].link}
                      className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:scale-[1.02]"
                    >
                      {ads[currentSlide].cta}
                      <ArrowRight size={18} />
                    </Link>
                  </div>

                  <div className="hidden lg:flex lg:justify-end">
                    <div className="flex h-56 w-56 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md">
                      <div className="flex h-36 w-36 items-center justify-center rounded-full bg-white text-red-600 shadow-2xl">
                        <BookOpen size={52} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-md transition hover:bg-white"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-md transition hover:bg-white"
            >
              <ChevronRight size={20} />
            </button>

            <div className="mt-5 flex items-center justify-center gap-2">
              {ads.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentSlide === index
                      ? "w-8 bg-red-600"
                      : "w-2.5 bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="rounded-[1.75rem] border border-slate-100/80 bg-white/90 p-6 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                  <stat.icon size={24} />
                </div>

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
                  {stat.label}
                </p>

                <p className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES + COURSES */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-red-600">
              Our Courses
            </span>

            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Start Your Next
              <br className="hidden sm:block" />
              <span className="text-red-600">Learning Chapter.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
              Explore handpicked courses designed to feel clear, focused, and
              professionally presented for a better learning experience.
            </p>
          </div>

          {/* FEATURES */}
          <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="rounded-[2rem] border border-slate-100/80 bg-white/90 p-8 shadow-sm ring-1 ring-slate-100 transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-950 text-white">
                  <feature.icon size={22} />
                </div>

                <h3 className="text-xl font-bold tracking-tight text-slate-950">
                  {feature.title}
                </h3>

                <p className="mt-3 text-base leading-7 text-slate-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* COURSES 3 COL */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {loading ? (
              <div className="col-span-full flex flex-col items-center justify-center rounded-[2rem] border border-slate-100 bg-white py-20 shadow-sm">
                <Loader2 className="mb-4 h-12 w-12 animate-spin text-red-600" />
                <p className="font-medium text-slate-600">
                  Discovering best courses for you...
                </p>
              </div>
            ) : (
              featuredCourses.map((course) => (
                <motion.div key={course._id} variants={itemVariants}>
                  <Link
                    to={`/course/${course._id}`}
                    className="group block overflow-hidden rounded-[2rem] border border-slate-100/80 bg-white/95 p-3 shadow-sm ring-1 ring-slate-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-18px_rgba(15,23,42,0.15)]"
                  >
                    <div className="relative overflow-hidden rounded-[1.5rem] bg-slate-50">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="h-52 w-full object-cover transition duration-700 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/15 to-transparent" />

                      <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-red-600 shadow-sm">
                        {course.level}
                      </span>
                    </div>

                    <div className="p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                          {course.category}
                        </span>

                        <div className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-black text-slate-900">
                            {course.rating}
                          </span>
                        </div>
                      </div>

                      <h3 className="line-clamp-1 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-red-600">
                        {course.title}
                      </h3>

                      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                        <div className="flex flex-col">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            Price
                          </span>

                          <span className="text-xl font-black text-slate-950">
                            ₹{course.price}
                          </span>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-white transition-colors group-hover:bg-red-600">
                          <ArrowRight size={18} />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))
            )}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-slate-950 px-5 py-16 text-center text-white shadow-[0_30px_80px_-30px_rgba(15,23,42,0.7)] sm:px-8 sm:py-20 lg:rounded-[3rem]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Ready to start learning
              <br />
              <span className="text-red-500">with purpose?</span>
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-400">
              Join thousands of students today. Get unlimited access to courses,
              interactive projects, and a community that supports your growth.
            </p>

            <div className="mt-12 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 text-sm font-bold text-slate-950 transition hover:scale-[1.02]"
              >
                Get Started Today
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/courses"
                className="rounded-2xl border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-slate-950"
              >
                Explore All Courses
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;