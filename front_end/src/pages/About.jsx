import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award,Star, Target, Users, Heart, ArrowRight, Sparkles, ChevronDown } from 'lucide-react';
import Footer from '../components/Footer';

const About = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

    const testimonials = [
      {
        name: "Sarah Jenkins",
        role: "Frontend Developer",
        text: "StudyServe completely changed my career path. The structured approach and practical projects gave me the confidence to apply for my dream job.",
        image: "https://i.pravatar.cc/150?img=32",
      },
      {
        name: "Marcus Chen",
        role: "Data Analyst",
        text: "I loved the flexibility. I could learn at my own pace while working full-time. The quality of instructors is top-notch compared to other platforms.",
        image: "https://i.pravatar.cc/150?img=12",
      },
      {
        name: "Elena Rodriguez",
        role: "UI Designer",
        text: "The UI/UX course was a game-changer. It focused on real-world tools and workflows that I use every single day in my professional role.",
        image: "https://i.pravatar.cc/150?img=44",
      },
    ];
    
  

  const values = [
    {
      icon: Target,
      title: "Mission",
      description: "To democratize education and make quality learning accessible to everyone, regardless of their background."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We deliver high-quality learning experiences designed for real growth and immediate career impact."
    },
    {
      icon: Users,
      title: "Community",
      description: "We nurture a supportive environment where learners grow together, share knowledge, and build networks."
    },
    {
      icon: Heart,
      title: "Impact",
      description: "We create meaningful change through education, empowering individuals to reshape their futures."
    }
  ];

  const team = [
    {
      name: "Dr. Sarah Johnson",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=600&fit=crop"
    },
    {
      name: "Michael Chen",
      role: "Head of Curriculum",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop"
    },
    {
      name: "Emily Rodriguez",
      role: "Instructor Relations",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=600&fit=crop"
    },
    {
      name: "James Wilson",
      role: "Technical Lead",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop"
    }
  ];

  const milestones = [
    { year: "2020", title: "The Beginning", description: "StudyServe was founded with a vision to bridge the global skills gap." },
    { year: "2021", title: "Early Growth", description: "Reached our first 10,000 active learners and expanded course offerings." },
    { year: "2022", title: "Platform Expansion", description: "Launched our enterprise learning solutions and mobile applications." },
    { year: "2023", title: "Global Reach", description: "Expanded to over 50 countries, translating courses into 10 languages." },
    { year: "2024", title: "Industry Leader", description: "Recognized as a top emerging ed-tech platform with 500+ premium courses." }
  ];

  const stats = [
    { value: "500+", label: "Premium Courses" },
    { value: "50K+", label: "Active Learners" },
    { value: "95%", label: "Career Placement Rate" },
    { value: "50+", label: "Countries Reached" }
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen">
      {/* Values Section */}
      <section className="py-5 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-red-100/50 via-slate-50 to-slate-50 -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="text-center max-w-3xl mx-auto mb-14"
          >
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-5">Our Core Values</h2>
            <p className="text-xl text-slate-600">The principles that guide everything we do, build, and teach.</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeUpVariant}
                className="bg-white rounded-4xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-red-900/5 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-6 text-red-600">
                  <value.icon size={28} />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
    <section className="relative overflow-hidden bg-slate-950 py-24">
  {/* Background Glow */}
  <div className="absolute inset-0">
    <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-500/10 blur-3xl" />
    <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
  </div>

  {/* Noise Overlay */}
  <div
    className="absolute inset-0 opacity-10 mix-blend-overlay"
    style={{
      backgroundImage:
        "url('https://grainy-gradients.vercel.app/noise.svg')",
    }}
  />

  <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={staggerContainer}
      className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          variants={fadeUpVariant}
          className="text-center"
        >
          <div className="mb-3 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
            {stat.value}
          </div>

          <div className="text-sm font-bold uppercase tracking-[0.3em] text-red-400">
            {stat.label}
          </div>
        </motion.div>
      ))}
    </motion.div>
  </div>
</section>

      {/* Timeline Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-6">Our Journey</h2>
            <p className="text-xl text-slate-600">How we grew from a small idea to a global platform.</p>
          </motion.div>

          <div className="relative">
            <div className="absolute top-0 bottom-0 left-8 sm:left-1/2 w-1 bg-slate-100 -translate-x-1/2 rounded-full" />
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={fadeUpVariant}
                  className={`relative flex items-center justify-between flex-col sm:flex-row ${index % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}
                >
                  <div className="hidden sm:block w-5/12" />
                  
                  <div className="absolute left-8 sm:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-red-100 flex items-center justify-center z-10 shadow-sm">
                    <div className="w-4 h-4 rounded-full bg-red-600" />
                  </div>
                  
                  <div className={`w-full sm:w-5/12 pl-24 sm:pl-0 ${index % 2 === 0 ? 'sm:text-left' : 'sm:text-right'}`}>
                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:shadow-lg transition-shadow">
                      <span className="text-red-600 font-black text-2xl mb-2 block tracking-tight">{milestone.year}</span>
                      <h3 className="text-xl font-bold text-slate-900 mb-2">{milestone.title}</h3>
                      <p className="text-slate-600">{milestone.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-6">Meet the Team</h2>
            <p className="text-xl text-slate-600">The passionate educators and engineers behind StudyServe.</p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                variants={fadeUpVariant}
                className="group relative"
              >
                <div className="relative rounded-4xl overflow-hidden aspect-4/5 mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <h3 className="text-xl font-black text-slate-900">{member.name}</h3>
                <p className="text-red-600 font-bold text-sm">{member.role}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-24 sm:px-6 lg:px-8 bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center flex flex-col items-center">
            <span className="text-xs font-black uppercase tracking-[0.2em] text-red-600 flex items-center gap-2">
              Learner Stories
            </span>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Trusted by professionals
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm transition-all hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]"
              >
                <div className="mb-6 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>

                <p className="min-h-24 text-lg leading-relaxed text-slate-700 italic">
                  "{testimonial.text}"
                </p>

                <div className="mt-8 flex items-center gap-4 pt-6 border-t border-slate-100">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <div>
                    <p className="font-bold text-slate-900">
                      {testimonial.name}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;