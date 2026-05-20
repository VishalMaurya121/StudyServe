import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from '../components/Footer';
import { contactAPI } from '../utils/api';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(''); 

    try {
      console.log(formData);
      const response=await contactAPI.sendMessage(formData);
      console.log(response);
      toast.success(response?.data?.message)
      setSubmitted(true);

      setTimeout(() => {
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSubmitted(false);
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'support@studyserve.com',
      description: "We'll get back to you within 24 hours"
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+1 (234) 567-890',
      description: 'Available Mon-Fri, 9 AM - 6 PM'
    },
    {
      icon: MapPin,
      title: 'Address',
      value: '123 Learning Street, Tech Hub',
      description: 'Visit our office anytime'
    },
    {
      icon: Clock,
      title: 'Support Hours',
      value: '24/7 Online Support',
      description: 'Chat, email, and phone support'
    }
  ];

  const faqs = [
    {
      question: 'How do I enroll in a course?',
      answer: 'Simply browse our course catalog, select a course, and click "Enroll Now". You\'ll get instant access to course materials.'
    },
    {
      question: 'Can I get a refund?',
      answer: 'Yes, we offer a 30-day money-back guarantee if you\'re not satisfied with any of our courses.'
    },
    {
      question: 'How do I download materials?',
      answer: 'All course materials including videos, PDFs, and resources are available for download directly within your course dashboard.'
    },
    {
      question: 'Are the courses self-paced?',
      answer: 'Yes, all courses are self-paced, allowing you to learn at your own convenience with lifetime access.'
    }
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen pt-4">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-red-600 rounded-full blur-[150px] opacity-20" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-rose-600 rounded-full blur-[150px] opacity-20" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-red-400 border border-white/10 backdrop-blur-md mb-6"
          >
            <Sparkles size={16} />
            <span>We're Here To Help</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl sm:text-7xl font-black text-white tracking-tight mb-6"
          >
            Get in <span className="text-transparent bg-clip-text bg-linear-to-r from-red-500 to-rose-400">Touch</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-300 max-w-2xl mx-auto font-medium"
          >
            Have questions about our platform or need technical support? Our team is ready to assist you.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 -mt-16 relative z-20">
        
        {/* Contact Info Cards */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24"
        >
          {contactInfo.map((info, index) => (
            <motion.div 
              key={index} 
              variants={fadeUpVariant}
              className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center mb-6 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                <info.icon size={24} />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">{info.title}</h3>
              <p className="text-red-600 font-bold mb-2">{info.value}</p>
              <p className="text-sm font-semibold text-slate-500 leading-relaxed">{info.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          
          {/* Form Area */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="lg:col-span-3 bg-white rounded-[2.5rem] p-6 sm:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100"
          >
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-4 tracking-tight">Send a Message</h2>
              <p className="text-lg text-slate-500 font-medium">Fill out the form below and we'll get back to you shortly.</p>
            </div>

            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-emerald-50 border border-emerald-100 rounded-3xl p-10 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                  <Send size={24} />
                </div>
                <h3 className="text-2xl font-black text-emerald-800 mb-2">Message Sent!</h3>
                <p className="text-emerald-600 font-medium">Thank you for reaching out. We will respond shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
                    <p className="text-red-600 font-medium text-sm">{error}</p>
                  </div>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      className="block w-full rounded-2xl border-none bg-slate-50 py-3 px-5 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200/60 focus:ring-2 focus:ring-inset focus:ring-red-600 transition-all outline-none disabled:opacity-50"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      className="block w-full rounded-2xl border-none bg-slate-50 py-4 px-5 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200/60 focus:ring-2 focus:ring-inset focus:ring-red-600 transition-all outline-none disabled:opacity-50"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className="block w-full rounded-2xl border-none bg-slate-50 py-3 px-5 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200/60 focus:ring-2 focus:ring-inset focus:ring-red-600 transition-all outline-none disabled:opacity-50"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    rows={6}
                    className="block w-full rounded-2xl border-none bg-slate-50 py-3 px-5 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-200/60 focus:ring-2 focus:ring-inset focus:ring-red-600 transition-all outline-none resize-none disabled:opacity-50"
                    placeholder="Write your message here..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full text-lg py-3 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Map/Location Sidebar */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="lg:col-span-2 space-y-8"
          >
            <div className="relative rounded-4xl overflow-hidden aspect-4/3 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
                alt="Office Location"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-900/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 glass-premium rounded-2xl p-4 border border-white/20">
                <div className="flex items-center gap-2 text-white font-bold">
                  <MapPin size={18} className="text-red-400" />
                  Visit our HQ
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
              <h3 className="text-2xl font-black text-slate-900 mb-6">Our Offices</h3>
              <div className="space-y-6">
                <div className="group relative pl-6 border-l-2 border-red-600">
                  <p className="font-black text-slate-900 text-lg mb-1">Global Headquarters</p>
                  <p className="text-slate-600 font-medium">123 Learning Street,</p>
                  <p className="text-slate-600 font-medium">Tech Hub, EC 12345</p>
                </div>
                <div className="group relative pl-6 border-l-2 border-slate-200 hover:border-red-600 transition-colors">
                  <p className="font-black text-slate-900 text-lg mb-1">European Branch</p>
                  <p className="text-slate-600 font-medium">456 Education Avenue,</p>
                  <p className="text-slate-600 font-medium">Innovation Park, EU 67890</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* FAQs Section */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Frequently Asked Questions</h2>
            <p className="text-xl text-slate-500 font-medium">Quick answers to questions you may have.</p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid sm:grid-cols-2 gap-6"
          >
            {faqs.map((faq, index) => (
              <motion.div 
                key={index} 
                variants={fadeUpVariant}
                className="bg-slate-50 rounded-4xl p-8 border border-slate-100 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-red-600 font-black mb-4 shadow-sm">
                  ?
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 leading-snug">{faq.question}</h3>
                <p className="text-slate-600 font-medium leading-relaxed">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
