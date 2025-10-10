import { useState, useRef, useEffect } from 'react';
import { Send, CheckCircle, AlertCircle, Mail } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function ContactForm() {
  const [formData, setState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    otp: ''  // Field for OTP input
  });
  
  // Initialize EmailJS once when component mounts
  useEffect(() => {
    // This initializes EmailJS with your user ID
    // It's not required but recommended for better error handling
    if (!DEV_MODE) {
      emailjs.init('La0Ub6IbjB-NQmJvY');
    }
  }, []);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const [verificationError, setVerificationError] = useState('');
  const [otpInputVisible, setOtpInputVisible] = useState(false);
  
  // Store generated OTP in a ref
  const otpRef = useRef('');
  const formRef = useRef();
  
  // EmailJS service credentials
  // Using the provided credentials for EmailJS
  const SERVICE_ID = 'service_0xiroue';      // Your EmailJS service ID
  const OTP_TEMPLATE_ID = 'template_b9q2b9p';    // Your OTP template ID
  
  // Using the same template ID for message template
  // Note: This will only work if your template supports both sets of variables
  // For OTP: {{otp}}, {{to_name}}, {{to_email}}, {{from_name}}
  // For Contact Form: {{from_name}}, {{from_email}}, {{subject}}, {{message}}
  const MESSAGE_TEMPLATE_ID = 'template_b9q2b9p';  // Using the same template ID
  
  const PUBLIC_KEY = 'La0Ub6IbjB-NQmJvY';      // Your EmailJS public key
  
  // Development mode flag - keeping form submissions in dev mode until we confirm template works
  const DEV_MODE = true;
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setState(prev => ({ ...prev, [name]: value }));
    
    // Reset verification if email changes
    if (name === 'email') {
      setOtpSent(false);
      setEmailVerified(false);
      setOtpInputVisible(false);
      setVerificationError('');
    }
  };
  
  // Generate a 6-digit OTP
  const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };
  
  const handleSendOTP = async () => {
    if (!formData.email) return;
    
    try {
      setOtpSent(true);
      setVerificationError('');
      
      // Generate a 6-digit OTP
      const newOTP = generateOTP();
      otpRef.current = newOTP;
      
      // Since we have OTP credentials, always use real EmailJS for OTP
      // but show the OTP in dev mode for easier testing
      
      // Prepare template parameters
      const templateParams = {
        to_email: formData.email,
        to_name: formData.name || 'User',
        otp: newOTP,
        from_name: 'Portfolio Contact Form'
      };
      
      // Send OTP email using EmailJS
      await emailjs.send(
        SERVICE_ID,
        OTP_TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );
      
      if (DEV_MODE) {
        // In development mode, also log the OTP for easier testing
        console.log('Your OTP is', newOTP);
        // Don't alert in production, but useful for testing
        window.alert(`OTP sent to ${formData.email}\n\nFor testing, your OTP is: ${newOTP}`);
      } else {
        console.log('OTP sent to', formData.email);
      }
      
      setOtpInputVisible(true);
    } catch (error) {
      console.error('Failed to send OTP:', error);
      setOtpSent(false);
      setVerificationError(`Failed to send OTP. Please try again.`);
      // Show error in popup alert
      window.alert(`Failed to send verification code. Please try again.`);
    }
  };
  
  // Verify OTP entered by user
  const verifyOTP = () => {
    if (formData.otp === otpRef.current) {
      setEmailVerified(true);
      setVerificationError('');
      // Show success popup for verification
      window.alert('Email successfully verified!.');
    } else {
      setVerificationError('Invalid OTP. Please try again.');
      // Show error popup for invalid OTP
      window.alert('Invalid verification code. Please try again.');
    }
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!emailVerified) return;
    
    setIsSubmitting(true);
    
    try {
      // Let's test if we can use the same template for message submissions
      console.log('Attempting to send message using template:', MESSAGE_TEMPLATE_ID);
      
      // Prepare template parameters for the message submission
      // Including both OTP template variables and message template variables
      const templateParams = {
        // Contact form message variables
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        
        // Include OTP template variables to be safe
        to_email: 'your-email@example.com', // Where you want to receive messages
        to_name: 'Portfolio Owner',
        otp: 'N/A' // Not needed for contact form submission
      };
      
      // Even in DEV_MODE, let's try to send a real test message
      // to see if the template works for both purposes
      const sendResult = await emailjs.send(
        SERVICE_ID,
        MESSAGE_TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );
      
      console.log('EmailJS submission result:', sendResult);
      
      // Reset form after successful submission
      setState({
        name: '',
        email: '',
        subject: '',
        message: '',
        otp: ''
      });
      
      setIsSubmitting(false);
      setOtpSent(false);
      setEmailVerified(false);
      setOtpInputVisible(false);
      
      // Force a browser popup alert for success message
      window.alert('Thank you for your message! I will get back to you soon.');
      
    } catch (error) {
      console.error('Failed to send message:', error);
      setIsSubmitting(false);
      
      // Force a browser popup alert for error message
      window.alert('Failed to send message. Please try again later.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0D1117] flex items-center justify-center p-5">
      <div className="w-full max-w-[480px]">
        {/* Header with icon */}
        <div className="bg-[#161B22] border border-[#30363D] rounded-t-md px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Mail size={18} className="text-[#58A6FF]" />
            <h2 className="text-[#E6EDF3] font-medium tracking-tight text-lg">Send a Message</h2>
          </div>
          {emailVerified && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#1F2937]/40 rounded-full">
              <CheckCircle size={12} className="text-[#3FB950]" />
              <span className="text-xs text-[#3FB950] font-medium">Verified</span>
            </div>
          )}
        </div>
        
        {/* Main content */}
        <div className="bg-[#0D1117] border border-[#30363D] border-t-0 rounded-b-md p-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[#C9D1D9] mb-2.5">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 bg-[#0D1117] border border-[#30363D] rounded-md text-[#C9D1D9] placeholder-[#8B949E] focus:outline-none focus:border-[#58A6FF] focus:ring-1 focus:ring-[#58A6FF]/30 shadow-sm"
                placeholder="John Doe"
              />
            </div>
            
            {/* Email field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[#C9D1D9] mb-2.5">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 bg-[#0D1117] border border-[#30363D] rounded-md text-[#C9D1D9] placeholder-[#8B949E] focus:outline-none focus:border-[#58A6FF] focus:ring-1 focus:ring-[#58A6FF]/30 shadow-sm"
                placeholder="john@example.com"
              />
            </div>
            
            {/* Email Verification Card */}
            <div className="bg-[#161B22] border border-[#30363D] rounded-md p-4 mt-5 mb-2">
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="text-sm font-medium text-[#C9D1D9]">Email Verification</h3>
                {DEV_MODE && (
                  <div className="flex items-center gap-1.5 text-[#F0883E]">
                    <AlertCircle size={14} />
                    <span className="text-xs font-medium">Dev Mode</span>
                  </div>
                )}
                {emailVerified && (
                  <div className="flex items-center gap-1.5 text-[#3FB950]">
                    <CheckCircle size={14} />
                    <span className="text-xs">Verified</span>
                  </div>
                )}
                {otpSent && !emailVerified && !DEV_MODE && (
                  <div className="flex items-center gap-1.5 text-[#F85149]">
                    <AlertCircle size={14} />
                    <span className="text-xs">Pending</span>
                  </div>
                )}
              </div>
              
              {/* OTP Input field (conditionally rendered) */}
              {otpInputVisible && !emailVerified && (
                <div className="mb-3">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="otp" className="text-xs font-medium text-[#C9D1D9]">
                      Enter the 6-digit code sent to your email
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        id="otp"
                        name="otp"
                        value={formData.otp}
                        onChange={handleChange}
                        maxLength={6}
                        className="flex-1 px-3.5 py-2 bg-[#0D1117] border border-[#30363D] rounded-md text-[#C9D1D9] placeholder-[#8B949E] focus:outline-none focus:border-[#58A6FF] focus:ring-1 focus:ring-[#58A6FF]/30"
                        placeholder="123456"
                      />
                      <button
                        type="button"
                        onClick={verifyOTP}
                        className="px-3 py-2 text-xs font-medium rounded-md bg-[#1F6FEB] text-white hover:bg-[#388BFD] transition-colors"
                      >
                        Verify
                      </button>
                    </div>
                    {verificationError && (
                      <p className="text-xs text-[#F85149] mt-1">{verificationError}</p>
                    )}
                  </div>
                </div>
              )}
              
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleSendOTP}
                  disabled={!formData.email || (otpSent && !formData.otp)}
                  className={`px-5 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                    !formData.email || (otpSent && emailVerified)
                      ? "bg-[#21262D] text-[#8B949E] cursor-not-allowed border border-[#30363D]"
                      : "bg-[#238636] text-white hover:bg-[#2EA043] border border-[#238636] hover:border-[#2EA043]"
                  }`}
                >
                  {!otpSent ? "Send OTP" : (emailVerified ? "Verified" : "Resend OTP")}
                </button>
              </div>
            </div>
            
            {/* Subject field */}
            <div className="pt-3">
              <label htmlFor="subject" className="block text-sm font-medium text-[#C9D1D9] mb-2.5">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-3.5 py-2.5 bg-[#0D1117] border border-[#30363D] rounded-md text-[#C9D1D9] placeholder-[#8B949E] focus:outline-none focus:border-[#58A6FF] focus:ring-1 focus:ring-[#58A6FF]/30 shadow-sm"
                placeholder="Project Collaboration"
              />
            </div>
            
            {/* Message field */}
            <div>
              <div className="flex justify-between items-center mb-2.5">
                <label htmlFor="message" className="block text-sm font-medium text-[#C9D1D9]">
                  Message
                </label>
                <span className="text-xs text-[#8B949E]">Required</span>
              </div>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-3.5 py-2.5 bg-[#0D1117] border border-[#30363D] rounded-md text-[#C9D1D9] placeholder-[#8B949E] focus:outline-none focus:border-[#58A6FF] focus:ring-1 focus:ring-[#58A6FF]/30 shadow-sm resize-none"
                placeholder="Tell me about your project or just say hello..."
              />
            </div>
            
            {/* Submit button area */}
            <div className="pt-4 flex justify-center border-t border-[#30363D] mt-6">
              <button
                type="submit"
                disabled={!emailVerified || isSubmitting}
                className={`px-5 py-2 text-sm font-medium rounded-md transition-all duration-200 flex items-center gap-2 ${
                  emailVerified && !isSubmitting
                    ? "bg-[#238636] text-white hover:bg-[#2EA043] shadow-sm"
                    : "bg-[#21262D] text-[#8B949E] cursor-not-allowed border border-[#30363D]"
                }`}
              >
                <Send size={15} />
                <span>{emailVerified ? "Send Message" : "Verify Email First"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}