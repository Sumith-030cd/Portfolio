"use client";

import { useState, useEffect } from 'react';
import EmailJSDebug from './utils/emailjs-debug';

export default function EmailJSTest() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);
  const [isSending, setIsSending] = useState(false);
  
  // Initialize EmailJS when component mounts
  useEffect(() => {
    const initResult = EmailJSDebug.init();
    setIsInitialized(initResult);
    setStatus(initResult ? 'EmailJS initialized successfully' : 'Failed to initialize EmailJS');
  }, []);
  
  const handleSendTest = async () => {
    if (!email) {
      setStatus('Please enter an email address');
      return;
    }
    
    setIsSending(true);
    setStatus('Sending test OTP...');
    
    try {
      const sendResult = await EmailJSDebug.testSend(email);
      setStatus(sendResult ? `Test OTP sent successfully to ${email}` : 'Failed to send test OTP');
    } catch (error) {
      setStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsSending(false);
    }
  };
  
  return (
    <div className="p-6 max-w-md mx-auto bg-slate-800 rounded-lg shadow-lg mt-10 text-white">
      <h1 className="text-2xl font-bold mb-4">EmailJS Test Tool</h1>
      
      <div className="mb-6 p-4 bg-slate-700 rounded">
        <h2 className="font-semibold text-lg mb-2">Configuration</h2>
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="font-medium">Service ID:</div>
          <div>{EmailJSDebug.config.serviceId}</div>
          <div className="font-medium">Template ID:</div>
          <div>{EmailJSDebug.config.templateId}</div>
          <div className="font-medium">Public Key:</div>
          <div>{EmailJSDebug.config.publicKey.substring(0, 4)}...{EmailJSDebug.config.publicKey.substring(EmailJSDebug.config.publicKey.length - 4)}</div>
          <div className="font-medium">Status:</div>
          <div className={isInitialized ? "text-green-400" : "text-red-400"}>
            {isInitialized ? "✓ Initialized" : "✗ Not Initialized"}
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <label htmlFor="testEmail" className="block text-sm font-medium mb-1">Test Email Address</label>
          <input
            type="email"
            id="testEmail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-3 py-2 bg-slate-900 border border-slate-600 rounded text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <button
          onClick={handleSendTest}
          disabled={isSending || !isInitialized}
          className={`w-full py-2 rounded font-medium transition-colors ${
            isSending || !isInitialized
              ? "bg-slate-600 text-slate-300 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {isSending ? "Sending..." : "Send Test OTP"}
        </button>
        
        {status && (
          <div className={`mt-4 p-3 rounded text-sm ${
            status.includes('successfully') 
              ? "bg-green-900/50 text-green-300 border border-green-700/50" 
              : status.includes('Failed') || status.includes('Error')
                ? "bg-red-900/50 text-red-300 border border-red-700/50"
                : "bg-blue-900/50 text-blue-300 border border-blue-700/50"
          }`}>
            {status}
          </div>
        )}
      </div>
      
      <div className="mt-6 text-xs text-slate-400">
        <p>Open browser console to see detailed debug information.</p>
      </div>
    </div>
  );
}