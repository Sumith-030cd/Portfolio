"use client";

import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';

export default function EmailJSTester() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const otpRef = useRef(Math.floor(100000 + Math.random() * 900000).toString());
  
  // EmailJS credentials - make sure these match what you use in your form
  const SERVICE_ID = 'service_0xiroue';
  const TEMPLATE_ID = 'template_b9q2b9p';
  const PUBLIC_KEY = 'La0Ub6IbjB-NQmJvY';

  // Initialize EmailJS
  const init = () => {
    try {
      emailjs.init({
        publicKey: PUBLIC_KEY
      });
      console.log('EmailJS initialized with:', PUBLIC_KEY);
      setStatus('EmailJS initialized');
      return true;
    } catch (error) {
      console.error('Failed to initialize EmailJS:', error);
      setStatus(`Initialization failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
      return false;
    }
  };

  const sendTestEmail = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setStatus('Please enter an email address');
      return;
    }
    
    // Initialize EmailJS
    init();
    
    setLoading(true);
    setStatus('Sending test email...');
    
    try {
      // Generate a new OTP
      otpRef.current = Math.floor(100000 + Math.random() * 900000).toString();
      console.log('OTP for testing:', otpRef.current);
      
      // Prepare template parameters
      const templateParams = {
        to_email: email,
        to_name: name || 'Test User',
        otp: otpRef.current,
        from_name: 'EmailJS Test',
        // Add any other parameters your template needs
      };
      
      console.log('Sending with parameters:', JSON.stringify(templateParams));
      console.log('Using service ID:', SERVICE_ID);
      console.log('Using template ID:', TEMPLATE_ID);
      
      // Send email
      const result = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams
      );
      
      console.log('SUCCESS!', result.status, result.text);
      setStatus(`Email sent successfully! Status: ${result.status}`);
    } catch (error) {
      console.error('FAILED...', error);
      setStatus(`Failed to send email: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-slate-800 rounded-lg shadow-xl text-white">
      <h1 className="text-2xl font-bold mb-6">EmailJS Test Tool</h1>
      
      <form onSubmit={sendTestEmail} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1">Your Name</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white"
            placeholder="John Doe"
          />
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">Your Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white"
            placeholder="john@example.com"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 px-4 rounded font-medium ${
            loading ? 'bg-slate-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? 'Sending...' : 'Send Test Email with OTP'}
        </button>
      </form>
      
      {status && (
        <div className={`mt-6 p-4 rounded text-sm ${
          status.includes('success') 
            ? 'bg-green-800/50 border border-green-700'
            : status.includes('Failed') 
              ? 'bg-red-800/50 border border-red-700'
              : 'bg-blue-800/50 border border-blue-700'
        }`}>
          {status}
        </div>
      )}
      
      <div className="mt-8 p-4 bg-slate-700 rounded-lg">
        <h2 className="font-semibold mb-2">EmailJS Configuration:</h2>
        <ul className="text-sm space-y-1 text-slate-300">
          <li><span className="font-medium text-white">Service ID:</span> {SERVICE_ID}</li>
          <li><span className="font-medium text-white">Template ID:</span> {TEMPLATE_ID}</li>
          <li><span className="font-medium text-white">Public Key:</span> {PUBLIC_KEY.substring(0, 4)}...{PUBLIC_KEY.substring(PUBLIC_KEY.length - 4)}</li>
          <li className="pt-2 text-xs text-slate-400">Check browser console for detailed logs</li>
        </ul>
      </div>
    </div>
  );
}