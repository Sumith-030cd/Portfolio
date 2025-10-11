"use client";

import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { validateEmail } from './utils/validation';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    otp: '' // Add OTP field
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  // Store generated OTP
  const otpRef = useRef('');
  
  // EmailJS configuration
  const SERVICE_ID = 'service_0xiroue';
  const OTP_TEMPLATE_ID = 'template_b9q2b9p';  // Template for OTP verification
  const CONTACT_TEMPLATE_ID = 'template_549abwc';  // Template for contact form submissions
  const PUBLIC_KEY = 'La0Ub6IbjB-NQmJvY';
  
  // Initialize EmailJS
  useEffect(() => {
    try {
      // Check if emailjs is loaded correctly
      if (!emailjs) {
        console.error('EmailJS not loaded!');
        return;
      }
      
      // Initialize EmailJS with the public key
      emailjs.init(PUBLIC_KEY);
    } catch (err) {
      console.error('Error during EmailJS initialization:', err);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailVerified) return;
    
    setIsSubmitting(true);
    
    try {
      // Prepare template parameters for sending the message
      // Based on template configuration:
      // - to_email: sumithsuvarna78@gmail.com (set in template)
      // - from_name: {{name}}
      // - reply_to: {{email}}
      const templateParams = {
        // Match the template variables exactly
        name: formData.name,
        email: formData.email, // This is used for reply_to in the template
        message: formData.message,
        time: new Date().toLocaleString(),
        
        // Subject of the email (may be used in the template or as the email subject)
        subject: formData.subject || 'Message from Portfolio Contact Form',
      };
      
      // Send the message using EmailJS
      await emailjs.send(
        SERVICE_ID,
        CONTACT_TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );
      
      // Reset the form
      setFormData({ name: '', email: '', subject: '', message: '', otp: '' });
      
      // Set form submission success state instead of alert
      setFormSubmitted(true);
      
      // Reset verification state
      setEmailVerified(false);
      setOtpSent(false);
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        setFormSubmitted(false);
      }, 5000);
      
    } catch (error) {
      // Simple error logging for production
      console.error('Failed to send message:', error);
      
      // User-friendly error message
      window.alert('Failed to send message. Please try again later.');
      
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    // Reset verification if email changes
    if (e.target.name === 'email') {
      setEmailVerified(false);
      setOtpSent(false);
    }
  };
  
  // Generate a 6-digit OTP
  const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const handleSendOTP = () => {
    // Validate email before sending OTP
    if (!validateEmail(formData.email) || isSubmitting) {
      alert('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    // Generate a random 6-digit OTP
    const newOtp = generateOTP();
    otpRef.current = newOtp;
    
    // For development purposes, show the OTP in console AND alert (temporary)
    console.log('OTP generated:', newOtp);
    
    // Prepare template parameters for sending the OTP
    // These parameters must match EXACTLY what's expected in the EmailJS template
    const templateParams = {
      // CRITICAL: Your template uses {{email}} for the recipient
      email: formData.email,
      
      // EXACT variables from your template
      passcode: newOtp,  // Your template uses {{passcode}} for the OTP
      time: new Date(Date.now() + 15 * 60000).toLocaleTimeString(), // 15 minutes from now
      
      // Replace [Company Name] placeholders
      company_name: 'Sumith V Suvarna',
      
      // Essential parameters
      to_name: formData.name || 'User',
      from_name: 'Portfolio Contact Form',
      subject: 'Email Verification Code', 
      message: `Your verification code is: ${newOtp}`, 
      reply_to: 'sumithsuvarna78@gmail.com', // Your specific reply-to address
      
      // Add any other parameters your EmailJS template might expect
      user_name: formData.name || 'User',
    };
    
    console.log('Sending OTP email with params:', JSON.stringify(templateParams));
    
    // Verify recipient email is set properly
    if (!formData.email || formData.email.trim() === '') {
      console.error('Recipient email is empty!');
      alert('Please enter a valid email address');
      setIsSubmitting(false);
      return;
    }
    
    // Basic logging for production
    console.log(`Sending verification code to: ${formData.email}`);
    
    // Send the OTP using EmailJS with more detailed logging
    emailjs.send(
      SERVICE_ID,
      OTP_TEMPLATE_ID,
      templateParams,
      PUBLIC_KEY // Add the public key as the fourth parameter
    )
    .then((response) => {
      console.log('OTP EMAIL SUCCESS!', response.status, response.text);
      setOtpSent(true);
      
      // Notification without revealing OTP
      window.alert(`Verification code sent to ${formData.email}. Please check your inbox.`);
    })
    .catch((error) => {
      // Simple error logging for production
      console.error('Failed to send OTP:', error);
      
      // User-friendly error message
      window.alert(`Failed to send verification code to ${formData.email}. Please try again.`);
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  };

  const verifyOTP = () => {
    if (formData.otp === otpRef.current) {
      setEmailVerified(true);
      window.alert('Email successfully verified! You can now send your message.');
    } else {
      window.alert('Invalid verification code. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-16 bg-[#0a101f] relative overflow-hidden min-h-screen flex items-center justify-center px-4 md:px-24">
      {/* Enhanced background with blue to dark gray gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#162449] to-[#0a101f]" />
        
        {/* Animated glowing orbs */}
        <motion.div 
          initial={{ opacity: 0.5 }}
          animate={{ opacity: [0.4, 0.6, 0.4] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-[#3b82f6]/10 via-[#1d4ed8]/8 to-transparent rounded-full blur-3xl" 
        />
        <motion.div 
          initial={{ opacity: 0.4 }}
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-[#6366f1]/10 via-[#4f46e5]/8 to-transparent rounded-full blur-3xl" 
        />
        
        {/* Subtle grid overlay for texture */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMDIwMjAiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djZoNnYtNmgtNnptNiA2djZoLTZ2LTZoNnptLTYtMTJ2NmgtNnYtNmg2em0tNiA2djZoLTZ2LTZoNnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />
      </div>

      <div className="w-full relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500">Contact Me</h2>
          <p className="text-base md:text-lg text-blue-100/80 font-light">Let&apos;s collaborate and build something amazing together.</p>
        </motion.div>

        <div className="w-full max-w-[380px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            viewport={{ once: true }}
            className="bg-[#0d1117]/80 backdrop-blur-md border border-white/10 rounded-md shadow-2xl overflow-hidden"
            style={{ boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.05) inset" }}
          >
            <div className="bg-gradient-to-r from-[#1e3a8a]/70 to-[#1e293b]/70 backdrop-blur-md px-6 py-4 border-b border-white/10">
              <h3 className="text-xl font-medium tracking-wide text-white flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Get In Touch
              </h3>
            </div>
            <div className="p-5">
            
            {formSubmitted ? (
              <div className="p-6">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 300, 
                    damping: 15 
                  }}
                  className="bg-gradient-to-br from-emerald-900/30 to-emerald-800/30 backdrop-blur-md border border-emerald-500/20 rounded-md p-6 mb-6 shadow-lg"
                >
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="relative">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.8, type: "spring", bounce: 0.4 }}
                        className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 flex items-center justify-center shadow-lg shadow-emerald-500/30"
                      >
                        <motion.svg 
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ delay: 0.4, duration: 0.8, ease: "easeInOut" }}
                          xmlns="http://www.w3.org/2000/svg" 
                          className="h-8 w-8 text-white" 
                          viewBox="0 0 20 20" 
                          strokeWidth="2"
                          stroke="currentColor"
                          fill="none"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </motion.svg>
                      </motion.div>
                    </div>
                    <div>
                      <motion.h4 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="font-semibold text-emerald-300 text-lg mb-2"
                      >
                        Message Sent Successfully!
                      </motion.h4>
                      <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                        className="text-sm text-emerald-100/80 leading-relaxed"
                      >
                        Thank you for your message. I appreciate your interest and will get back to you as soon as possible.
                      </motion.p>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0, duration: 0.5 }}
                >
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setFormSubmitted(false)}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm py-3.5 px-4 rounded-lg border border-blue-700/20 font-medium transition-all duration-300 shadow-lg flex items-center justify-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 15l-3-3m0 0l3-3m-3 3h8M3 12a9 9 0 1118 0 9 9 0 01-18 0z" />
                    </svg>
                    <span>Send Another Message</span>
                  </motion.button>
                </motion.div>
              </div>
            ) : (
              <motion.form 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                onSubmit={handleSubmit} 
                className="space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-col items-center">
                    <label htmlFor="name" className="block text-sm font-medium text-blue-300 mb-2 tracking-wide pl-3">Your Name</label>
                    <motion.div whileHover={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className="w-full flex justify-center">
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="block w-full max-w-[90%] mx-auto px-4 py-3 bg-[#0d1117]/60 backdrop-blur-sm border border-[#3b4966]/50 rounded-lg text-white placeholder-gray-400/60 
                        focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 
                        text-sm transition-all duration-300 ease-in-out shadow-[0_0_10px_rgba(59,73,102,0.1)]"
                        placeholder="Enter your full name"
                      />
                    </motion.div>
                  </div>
                  <div className="flex flex-col items-center">
                    <label htmlFor="email" className="block text-sm font-medium text-blue-300 mb-2 tracking-wide pl-3">Email Address</label>
                    <div className="flex flex-col gap-2 w-full items-center">
                      <motion.div whileHover={{ scale: otpSent ? 1 : 1.01 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className="w-full flex justify-center">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className={`block w-full max-w-[90%] mx-auto px-3 py-2.5 backdrop-blur-sm border rounded-lg text-white placeholder-gray-400/60 
                          text-sm transition-all duration-300 ease-in-out shadow-[0_0_10px_rgba(59,73,102,0.1)]
                          ${otpSent ? 
                            'bg-[#162037]/60 border-[#3b4966]/50 opacity-80' : 
                            'bg-[#0d1117]/60 border-[#3b4966]/50 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30'
                          }`}
                          placeholder="your.email@example.com"
                          disabled={otpSent && !isSubmitting}
                        />
                      </motion.div>
                      <div className="flex justify-center">
                        <motion.button
                          whileHover={!(!formData.email || otpSent || isSubmitting || emailVerified) ? { scale: 1.02 } : {}}
                          whileTap={!(!formData.email || otpSent || isSubmitting || emailVerified) ? { scale: 0.98 } : {}}
                          type="button"
                          onClick={handleSendOTP}
                          disabled={!formData.email || otpSent || isSubmitting || emailVerified}
                          className={`whitespace-nowrap px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ease-in-out shadow-md flex items-center justify-center gap-1.5 max-w-[150px] ${
                            !formData.email || otpSent || isSubmitting || emailVerified
                              ? 'bg-slate-700/50 text-slate-400 border border-slate-600/30 cursor-not-allowed backdrop-blur-sm'
                              : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border border-blue-700/50'
                          }`}
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                            />
                            <span>Sending...</span>
                          </>
                        ) : otpSent ? (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Code Sent</span>
                          </>
                        ) : (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            <span>Verify Email</span>
                          </>
                        )}
                      </motion.button>
                      </div>
                    </div>
                  </div>
                  
                  {/* OTP verification input field - only shown after OTP is sent */}
                  {otpSent && !emailVerified && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      transition={{ duration: 0.3 }}
                      className="flex flex-col items-center w-full"
                    >
                      <label htmlFor="otp" className="block text-sm font-medium text-blue-300 mb-2 tracking-wide pl-3">
                        Verification Code
                      </label>
                      <div className="flex flex-col gap-2 w-full items-center">
                        <motion.div whileHover={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className="w-full flex justify-center">
                          <input
                            type="text"
                            id="otp"
                            name="otp"
                            value={formData.otp}
                            onChange={handleChange}
                            className="block w-full max-w-[90%] mx-auto px-3 py-2.5 bg-[#0d1117]/60 backdrop-blur-sm border border-[#3b4966]/50 rounded-lg text-white placeholder-gray-400/60 
                            focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 
                            text-sm transition-all duration-300 ease-in-out shadow-[0_0_10px_rgba(59,73,102,0.1)]"
                            placeholder="Enter the 6-digit verification code"
                            maxLength={6}
                          />
                        </motion.div>
                        <div className="flex justify-center">
                          <motion.button
                            whileHover={!(!formData.otp || formData.otp.length !== 6 || isSubmitting) ? { scale: 1.02 } : {}}
                            whileTap={!(!formData.otp || formData.otp.length !== 6 || isSubmitting) ? { scale: 0.98 } : {}}
                            type="button"
                            onClick={verifyOTP}
                            disabled={!formData.otp || formData.otp.length !== 6 || isSubmitting}
                            className={`whitespace-nowrap px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300 ease-in-out shadow-md flex items-center justify-center gap-1.5 max-w-[150px] ${
                              !formData.otp || formData.otp.length !== 6 || isSubmitting
                                ? 'bg-slate-700/50 text-slate-400 border border-slate-600/30 cursor-not-allowed backdrop-blur-sm'
                                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border border-blue-700/50'
                            }`}
                        >
                          {!formData.otp || formData.otp.length !== 6 || isSubmitting ? (
                            <span>Verify</span>
                          ) : (
                            <>
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span>Verify</span>
                            </>
                          )}
                        </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
                
                {/* Email verification status indicator */}
                <motion.div 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="mb-4 overflow-hidden"
                >
                  <div className="backdrop-blur-md rounded-md border border-white/10 overflow-hidden shadow-md scale-95">
                    <div className="bg-gradient-to-r from-[#1e3a8a]/70 to-[#1e293b]/70 px-3 py-1.5 border-b border-white/10 flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <h4 className="text-xs font-medium text-blue-100">Verification Status</h4>
                    </div>
                    <div className="p-3 bg-[#0d1117]/60">
                      {emailVerified ? (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center gap-2 bg-emerald-900/20 border border-emerald-500/20 rounded-md p-2"
                        >
                          <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 text-white shadow-md shadow-emerald-500/20">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-xs font-medium text-emerald-400">Email Verified</div>
                            <div className="text-xs text-emerald-300/80 opacity-75">You can now send your message</div>
                          </div>
                        </motion.div>
                      ) : otpSent ? (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center gap-2 bg-blue-900/20 border border-blue-500/20 rounded-md p-2"
                        >
                          <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 text-white shadow-md shadow-blue-500/20">
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                              </svg>
                            </motion.div>
                          </div>
                          <div>
                            <div className="text-xs font-medium text-blue-400">Code Sent</div>
                            <div className="text-xs text-blue-300/80 opacity-75">Please check your email for the verification code</div>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center gap-2 bg-rose-900/20 border border-rose-500/20 rounded-md p-2"
                        >
                          <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-rose-400 to-red-500 text-white shadow-md shadow-rose-500/20">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-xs font-medium text-rose-400">Email Not Verified</div>
                            <div className="text-xs text-rose-300/80 opacity-75">Please verify your email address to continue</div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
                
                <div className="flex flex-col items-center">
                  <label htmlFor="subject" className="block text-sm font-medium text-blue-300 mb-2 tracking-wide pl-3">Subject</label>
                  <motion.div whileHover={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className="w-full flex justify-center">
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="block w-full max-w-[90%] mx-auto px-3 py-2.5 bg-[#0d1117]/60 backdrop-blur-sm border border-[#3b4966]/50 rounded-lg text-white placeholder-gray-400/60 
                      focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 
                      text-sm transition-all duration-300 ease-in-out shadow-[0_0_10px_rgba(59,73,102,0.1)]"
                      placeholder="Project Inquiry"
                    />
                  </motion.div>
                </div>
                
                <div className="flex flex-col items-center">
                  <label htmlFor="message" className="block text-sm font-medium text-blue-300 mb-2 tracking-wide pl-3">Message</label>
                  <motion.div whileHover={{ scale: 1.01 }} transition={{ type: "spring", stiffness: 400, damping: 10 }} className="w-full flex justify-center">
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="block w-full max-w-[90%] mx-auto px-3 py-2.5 bg-[#0d1117]/60 backdrop-blur-sm border border-[#3b4966]/50 rounded-lg text-white placeholder-gray-400/60 
                      focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 
                      text-sm transition-all duration-300 ease-in-out shadow-[0_0_10px_rgba(59,73,102,0.1)] resize-none"
                      placeholder="Write your message here..."
                    />
                  </motion.div>
                </div>
                
                <div className="flex justify-center mt-2">
                  <motion.button
                    whileHover={emailVerified ? { scale: 1.02 } : {}}
                    whileTap={emailVerified ? { scale: 0.98 } : {}}
                    type="submit"
                    disabled={!emailVerified || isSubmitting}
                    className={`max-w-[200px] py-3 px-6 font-medium rounded-lg transition-all duration-300 flex items-center justify-center gap-2 text-sm shadow-lg ${
                      emailVerified && !isSubmitting
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border border-blue-700/20"
                        : "bg-slate-700/50 text-slate-400 border border-slate-600/30 cursor-not-allowed backdrop-blur-sm"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                        />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="size-4" />
                        {emailVerified ? (
                          <span>Send Message</span>
                        ) : (
                          <span>Verify Email First</span>
                        )}
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.form>
            )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}