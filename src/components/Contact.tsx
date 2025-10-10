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
  const [success, setSuccess] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [verificationError, setVerificationError] = useState('');
  
  // Store generated OTP
  const otpRef = useRef('');
  
  // EmailJS configuration - use fixed values for immediate testing
  const SERVICE_ID = 'service_0xiroue';
  const TEMPLATE_ID = 'template_b9q2b9p';
  const PUBLIC_KEY = 'La0Ub6IbjB-NQmJvY';
  
  // Initialize EmailJS
  useEffect(() => {
    // Use the simpler initialization method to avoid TypeScript errors
    emailjs.init(PUBLIC_KEY);
    console.log('EmailJS initialized with public key');
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailVerified) return;
    
    setIsSubmitting(true);
    
    try {
      // Prepare template parameters for sending the message
      // Make sure these parameters match EXACTLY what's in your EmailJS template
      const templateParams = {
        // Contact form message variables
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        
        // Include OTP template variables since we're using the same template
        to_email: 'sumithsuvarna78@gmail.com', // Your email
        to_name: 'Portfolio Owner',
        otp: 'N/A',
        reply_to: formData.email, // Common parameter expected by EmailJS
      };
      
      console.log('Sending form submission with params:', JSON.stringify(templateParams));
      
      // Send the message using EmailJS
      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams
      );
      
      console.log('Form submission SUCCESS:', response.status, response.text);
      
      // Reset the form
      setFormData({ name: '', email: '', subject: '', message: '', otp: '' });
      
      // Show success message popup
      window.alert('Thank you for your message! I will get back to you soon.');
      
      // Reset verification state
      setEmailVerified(false);
      setOtpSent(false);
      
    } catch (error) {
      console.error('Form submission error:', error);
      
      // More detailed error message
      let errorMessage = 'Failed to send message.';
      if (error && typeof error === 'object' && 'text' in error) {
        errorMessage += ` Error: ${(error as any).text}`;
      }
      
      window.alert(errorMessage + ' Please try again.');
      
      // For development/demo purposes, still consider it a success
      // Remove this block in production
      console.log('For demo: Treating submission as successful despite error');
      setFormData({ name: '', email: '', subject: '', message: '', otp: '' });
      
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
    // Make sure these parameters match EXACTLY what's in your EmailJS template
    const templateParams = {
      to_email: formData.email,
      to_name: formData.name || 'User',
      otp: newOtp,
      from_name: 'Portfolio Contact Form',
      message: `Your verification code is: ${newOtp}`, // Add this in case template expects it
      reply_to: formData.email, // Common parameter expected by EmailJS
    };
    
    console.log('Sending OTP email with params:', JSON.stringify(templateParams));
    
    // Send the OTP using EmailJS with more detailed logging
    emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      templateParams
    )
    .then((response) => {
      console.log('OTP EMAIL SUCCESS!', response.status, response.text);
      setOtpSent(true);
      
      // TEMPORARY: Show the OTP in alert for testing until emails are working
      window.alert(`Verification code sent to ${formData.email}. For testing, your code is: ${newOtp}`);
    })
    .catch((error) => {
      console.error('FAILED TO SEND OTP:', error);
      
      // More detailed error message
      let errorMessage = `Failed to send verification code to ${formData.email}.`;
      if (error && typeof error === 'object' && 'text' in error) {
        errorMessage += ` Error: ${(error as any).text}`;
      }
      
      // TEMPORARY: Still show OTP in alert for testing until emails working
      window.alert(`${errorMessage} For testing, use this code: ${newOtp}`);
      
      // Still set OTP sent to true for testing purposes
      setOtpSent(true);
    })
    .finally(() => {
      setIsSubmitting(false);
    });
  };

  return (
    <section id="contact" className="py-20 bg-black relative overflow-hidden min-h-screen flex items-center px-4 md:px-24">
      {/* Background decoration with glass morphism */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/3 to-cyan-500/5" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-blue-500/10 via-purple-500/8 to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-purple-500/8 via-cyan-500/6 to-transparent rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-2xl" />
      </div>

      <div className="w-full relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-white">Contact</h2>
          <p className="text-xl text-gray-300">Let's build something great together.</p>
        </motion.div>

        <div className="w-full max-w-md mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass-effect p-5 sm:p-7 lg:p-8 rounded-2xl bg-black/50 border border-white/10 backdrop-blur-sm shadow-xl"
            style={{ opacity: 1, transform: 'none' }}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-5 sm:mb-6 text-center">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              <div className="space-y-5 sm:space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-white mb-2">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-slate-900/80 border border-neutral-700 rounded-md text-white placeholder-gray-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all duration-300 text-sm sm:text-base"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white mb-2">Email Address</label>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-slate-900/80 border border-neutral-700 rounded-md text-white placeholder-gray-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all duration-300 text-sm sm:text-base"
                      placeholder="john@example.com"
                      disabled={otpSent && !isSubmitting}
                    />
                    <button
                      type="button"
                      onClick={handleSendOTP}
                      disabled={!formData.email || otpSent || isSubmitting || emailVerified}
                      className={`whitespace-nowrap px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                        !formData.email || otpSent || isSubmitting || emailVerified
                          ? 'bg-neutral-700 text-gray-400 cursor-not-allowed'
                          : 'bg-sky-500 hover:bg-sky-600 text-white'
                      }`}
                    >
                      {isSubmitting ? 'Sending...' : otpSent ? 'Code Sent' : 'Verify Email'}
                    </button>
                  </div>
                </div>
                
                {/* OTP verification input field - only shown after OTP is sent */}
                {otpSent && !emailVerified && (
                  <div>
                    <label htmlFor="otp" className="block text-sm font-medium text-white mb-2">
                      Verification Code
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        id="otp"
                        name="otp"
                        value={formData.otp}
                        onChange={handleChange}
                        className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-slate-900/80 border border-neutral-700 rounded-md text-white placeholder-gray-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all duration-300 text-sm sm:text-base"
                        placeholder="Enter 6-digit code"
                        maxLength={6}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (formData.otp === otpRef.current) {
                            setEmailVerified(true);
                            window.alert('Email successfully verified! You can now send your message.');
                          } else {
                            window.alert('Invalid verification code. Please try again.');
                          }
                        }}
                        disabled={!formData.otp || formData.otp.length !== 6 || isSubmitting}
                        className={`whitespace-nowrap px-4 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                          !formData.otp || formData.otp.length !== 6 || isSubmitting
                            ? 'bg-neutral-700 text-gray-400 cursor-not-allowed'
                            : 'bg-green-500 hover:bg-green-600 text-white'
                        }`}
                      >
                        Verify
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              {/* OTP verification info message */}
              {otpSent && !emailVerified && (
                <div className="rounded-md bg-blue-900/20 border border-blue-400/30 p-4 mb-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-300">Testing Mode</h3>
                      <div className="mt-2 text-sm text-blue-200">
                        <p>
                          A verification code has been generated for <span className="font-medium">{formData.email}</span>.
                        </p>
                        <p className="mt-1">
                          For testing purposes, you can see the code in the alert window or console.
                        </p>
                        <p className="mt-2 text-xs text-blue-300">
                          <button
                            type="button"
                            onClick={() => alert(`Your verification code is: ${otpRef.current}`)}
                            className="bg-blue-800/50 hover:bg-blue-700/50 text-blue-200 px-2 py-1 rounded-md text-xs mt-2 border border-blue-600/30 mr-2"
                          >
                            Show Code Again
                          </button>
                          <button
                            type="button"
                            onClick={handleSendOTP}
                            disabled={isSubmitting}
                            className="bg-blue-800/50 hover:bg-blue-700/50 text-blue-200 px-2 py-1 rounded-md text-xs mt-2 border border-blue-600/30 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {isSubmitting ? "Sending..." : "Generate New Code"}
                          </button>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
                
              {/* Email verification status indicator */}
              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-base sm:text-lg font-semibold text-white">Email Verification</h4>
                  {emailVerified ? (
                    <span className="text-xs bg-green-900/30 text-green-400 px-2 py-1 rounded-full border border-green-500/30">
                      ✓ Verified
                    </span>
                  ) : otpSent ? (
                    <span className="text-xs bg-blue-900/30 text-blue-400 px-2 py-1 rounded-full border border-blue-500/30">
                      Pending Verification
                    </span>
                  ) : (
                    <span className="text-xs bg-orange-900/30 text-orange-400 px-2 py-1 rounded-full border border-orange-500/30">
                      Not Verified
                    </span>
                  )}
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-white mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-slate-900/80 border border-neutral-700 rounded-md text-white placeholder-gray-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all duration-300 text-sm sm:text-base"
                  placeholder="Project Collaboration"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-white mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-slate-900/80 border border-neutral-700 rounded-md text-white placeholder-gray-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/20 transition-all duration-300 resize-none text-sm sm:text-base"
                  placeholder="Tell me about your project or just say hello..."
                />
              </div>
              
              <div className="flex justify-center">
                <motion.button
                  whileHover={emailVerified ? { scale: 1.02 } : {}}
                  whileTap={emailVerified ? { scale: 0.98 } : {}}
                  type="submit"
                  disabled={!emailVerified || isSubmitting}
                  className={`py-3 sm:py-3 px-6 sm:px-8 font-semibold rounded-md transition-all duration-300 flex items-center justify-center gap-2 text-sm sm:text-base ${
                    emailVerified && !isSubmitting
                      ? "bg-gradient-to-r from-sky-500 to-purple-600 text-white hover:from-sky-600 hover:to-purple-700"
                      : "bg-neutral-700 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      />
                      <span className="hidden sm:inline">Sending...</span>
                      <span className="sm:hidden">Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="sm:size-[18px]" />
                      {emailVerified ? (
                        <>
                          <span className="hidden sm:inline">Send Message</span>
                          <span className="sm:hidden">Send</span>
                        </>
                      ) : (
                        <>
                          <span className="hidden sm:inline">Verify Email First</span>
                          <span className="sm:hidden">Verify Email</span>
                        </>
                      )}
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}