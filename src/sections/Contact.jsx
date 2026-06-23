import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaLinkedin, FaGithub, FaPaperPlane, FaCheckCircle, FaSpinner } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import resumePdf from '../assets/Jaya_Sai_Resume.pdf';

export default function Contact() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required.';
    if (!formData.email.trim()) {
      errors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim()) errors.subject = 'Subject is required.';
    if (!formData.message.trim()) {
      errors.message = 'Message cannot be empty.';
    } else if (formData.message.length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }
    return errors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsLoading(true);

    // EmailJS integration configurations
    const SERVICE_ID = 'service_lfod7bd'; 
    const TEMPLATE_ID = 'template_j7a0fbj';
    const PUBLIC_KEY = 'wK5UdCB_jxfRLvoiH';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then((result) => {
          console.log('Email sent successfully:', result.text);
          setIsLoading(false);
          setShowSuccess(true);
          setFormData({ name: '', email: '', subject: '', message: '' });
          setTimeout(() => setShowSuccess(false), 4000);
      }, (error) => {
          console.error('Email sending failed:', error.text);
          setIsLoading(false);
          alert('Failed to send message. Please try again or email directly to jai.jsr12345@gmail.com.');
      });
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Background neon light balls */}
      <div className="absolute top-1/3 left-1/10 w-96 h-96 bg-cyan-accent/5 -z-20 filter blur-[120px]" />
      <div className="absolute bottom-1/3 right-1/10 w-96 h-96 bg-purple-accent/5 -z-20 filter blur-[120px]" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Get In <span className="text-cyan-accent">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-accent to-purple-accent mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Direct Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-heading font-bold text-white">Let's talk about details.</h3>
              <p className="text-gray-400 font-sans leading-relaxed">
                Whether you have a vacancy for an internship, want to discuss a potential AI application, need cloud consulting, or just want to network—feel free to drop a message!
              </p>

              <div className="space-y-4 pt-6">
                <a
                  href="mailto:jai.jsr12345@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-gray-900/40 border border-gray-850 hover:border-cyan-accent/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-accent/10 flex items-center justify-center text-cyan-accent group-hover:scale-110 transition-transform duration-300">
                    <FaEnvelope size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-heading block">Drop an Email</span>
                    <span className="text-sm font-semibold text-gray-300 group-hover:text-white">
                      jai.jsr12345@gmail.com
                    </span>
                  </div>
                </a>

                <a
                  href="https://www.linkedin.com/in/jaya-sai-marni-94b914335/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-gray-900/40 border border-gray-850 hover:border-purple-accent/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-accent/10 flex items-center justify-center text-purple-accent group-hover:scale-110 transition-transform duration-300">
                    <FaLinkedin size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-heading block">Connect on LinkedIn</span>
                    <span className="text-sm font-semibold text-gray-300 group-hover:text-white">
                      linkedin.com/in/jaya-sai
                    </span>
                  </div>
                </a>

                <a
                  href="https://github.com/Sai-050"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-gray-900/40 border border-gray-850 hover:border-cyan-accent/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-accent/10 flex items-center justify-center text-cyan-accent group-hover:scale-110 transition-transform duration-300">
                    <FaGithub size={18} />
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-heading block">Explore Source Repositories</span>
                    <span className="text-sm font-semibold text-gray-300 group-hover:text-white">
                      github.com/jaya-sai
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Direct CV Button */}
            <div className="pt-8 lg:pt-0">
              <a
                href={resumePdf}
                download="Jaya_Sai_Resume.pdf"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl border border-cyan-accent/30 text-cyan-accent font-semibold text-sm hover:bg-cyan-accent/10 transition-all duration-300 glow-btn-cyan text-center"
              >
                Download Full Resume
              </a>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glassmorphism-card p-8 rounded-2xl space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col text-left">
                  <label htmlFor="name" className="text-xs font-heading font-medium text-gray-400 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="px-4 py-3 rounded-xl bg-gray-900/60 border border-gray-850 focus:border-cyan-accent focus:bg-gray-900 text-sm font-sans text-white focus:outline-none transition-all duration-300"
                    placeholder="Enter your name"
                  />
                  {formErrors.name && (
                    <span className="text-xs text-red-500 font-sans mt-1.5">{formErrors.name}</span>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col text-left">
                  <label htmlFor="email" className="text-xs font-heading font-medium text-gray-400 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="px-4 py-3 rounded-xl bg-gray-900/60 border border-gray-850 focus:border-cyan-accent focus:bg-gray-900 text-sm font-sans text-white focus:outline-none transition-all duration-300"
                    placeholder="Enter your email"
                  />
                  {formErrors.email && (
                    <span className="text-xs text-red-500 font-sans mt-1.5">{formErrors.email}</span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col text-left">
                <label htmlFor="subject" className="text-xs font-heading font-medium text-gray-400 mb-2">
                  Subject Topic
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="px-4 py-3 rounded-xl bg-gray-900/60 border border-gray-850 focus:border-cyan-accent focus:bg-gray-900 text-sm font-sans text-white focus:outline-none transition-all duration-300"
                  placeholder="Subject of message"
                />
                {formErrors.subject && (
                  <span className="text-xs text-red-500 font-sans mt-1.5">{formErrors.subject}</span>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col text-left">
                <label htmlFor="message" className="text-xs font-heading font-medium text-gray-400 mb-2">
                  Detailed Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleInputChange}
                  className="px-4 py-3 rounded-xl bg-gray-900/60 border border-gray-850 focus:border-cyan-accent focus:bg-gray-900 text-sm font-sans text-white focus:outline-none transition-all duration-300 resize-none"
                  placeholder="Explain your inquiry..."
                />
                {formErrors.message && (
                  <span className="text-xs text-red-500 font-sans mt-1.5">{formErrors.message}</span>
                )}
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-cyan-accent to-purple-accent text-white font-semibold text-sm hover:scale-[1.01] hover:shadow-lg hover:shadow-cyan-accent/20 transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100 disabled:shadow-none"
              >
                {isLoading ? (
                  <>
                    <FaSpinner className="animate-spin" size={16} />
                    <span>Delivering...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Success Modal Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 z-50 flex items-center justify-center px-6 bg-black/40 backdrop-blur-sm"
          >
            <div className="glassmorphism p-8 rounded-2xl max-w-sm w-full text-center border border-cyan-accent/30 shadow-2xl relative">
              <div className="flex justify-center text-cyan-accent mb-4">
                <FaCheckCircle size={48} className="animate-bounce" />
              </div>
              <h3 className="text-xl font-heading font-bold text-white mb-2">Message Dispatched!</h3>
              <p className="text-xs md:text-sm text-gray-400 font-sans leading-relaxed">
                Thank you for contacting Jaya Sai Marni. Your message has been sent successfully.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
