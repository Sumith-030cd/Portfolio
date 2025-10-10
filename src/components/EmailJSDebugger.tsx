"use client";

import { useState } from 'react';
import emailjs from '@emailjs/browser';

export default function EmailJSDebugger() {
  const [serviceId, setServiceId] = useState('service_0xiroue');
  const [templateId, setTemplateId] = useState('template_b9q2b9p');
  const [publicKey, setPublicKey] = useState('La0Ub6IbjB-NQmJvY');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [logs, setLogs] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Add log entry with timestamp
  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [`[${timestamp}] ${message}`, ...prev]);
  };

  // Test EmailJS initialization
  const testInitialization = () => {
    try {
      emailjs.init(publicKey);
      addLog(`✅ EmailJS initialized with public key: ${publicKey}`);
    } catch (error) {
      addLog(`❌ EmailJS initialization failed: ${error}`);
    }
  };

  // Test sending a test email
  const sendTestEmail = async () => {
    if (!email) {
      addLog('❌ Please enter an email address');
      return;
    }

    setIsLoading(true);
    setStatus('Sending test email...');

    try {
      // Generate test OTP
      const testOTP = Math.floor(100000 + Math.random() * 900000).toString();
      
      // Prepare template parameters
      const templateParams = {
        to_email: email,
        to_name: 'Test User',
        from_name: 'EmailJS Debug Tool',
        otp: testOTP,
        message: 'This is a test message from the EmailJS Debug Tool',
        subject: 'Test Email from Portfolio'
      };

      addLog(`📤 Attempting to send test email to ${email} with OTP: ${testOTP}`);
      addLog(`📋 Using serviceId: ${serviceId}, templateId: ${templateId}`);

      // Send the test email
      const response = await emailjs.send(
        serviceId, 
        templateId, 
        templateParams,
        publicKey
      );

      setStatus(`Success! Status: ${response.status}, Text: ${response.text}`);
      addLog(`✅ Email sent successfully! Status: ${response.status}, Text: ${response.text}`);
    } catch (error: any) {
      setStatus(`Failed: ${error.message || 'Unknown error'}`);
      addLog(`❌ Error sending email: ${JSON.stringify(error)}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">EmailJS Debugger</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
          <h2 className="text-xl font-semibold mb-4">Configuration</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Service ID</label>
              <input
                type="text"
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-md text-white"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Template ID</label>
              <input
                type="text"
                value={templateId}
                onChange={(e) => setTemplateId(e.target.value)}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-md text-white"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Public Key</label>
              <input
                type="text"
                value={publicKey}
                onChange={(e) => setPublicKey(e.target.value)}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-md text-white"
              />
            </div>
            
            <div>
              <button 
                onClick={testInitialization}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Test Initialization
              </button>
            </div>
          </div>
          
          <div className="mt-6 border-t border-slate-700 pt-6">
            <h2 className="text-xl font-semibold mb-4">Send Test Email</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Test Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-md text-white"
                />
              </div>
              
              <div>
                <button 
                  onClick={sendTestEmail}
                  disabled={isLoading}
                  className={`px-4 py-2 rounded-md ${isLoading ? 'bg-slate-700 text-slate-300' : 'bg-green-600 text-white hover:bg-green-700'}`}
                >
                  {isLoading ? 'Sending...' : 'Send Test Email'}
                </button>
              </div>
              
              {status && (
                <div className={`mt-2 p-3 rounded-md ${status.includes('Success') ? 'bg-green-900/50 border border-green-700' : 'bg-red-900/50 border border-red-700'}`}>
                  {status}
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
          <h2 className="text-xl font-semibold mb-4">Debug Logs</h2>
          <div className="bg-slate-800 p-4 rounded-md h-[500px] overflow-y-auto">
            {logs.length === 0 ? (
              <p className="text-slate-400 italic">No logs yet. Run a test to see logs here.</p>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="mb-2 font-mono text-sm">
                  {log}
                </div>
              ))
            )}
          </div>
          {logs.length > 0 && (
            <button
              onClick={() => setLogs([])}
              className="mt-2 px-3 py-1 bg-slate-700 text-white rounded-md text-sm hover:bg-slate-600"
            >
              Clear Logs
            </button>
          )}
        </div>
      </div>
      
      <div className="mt-6 p-4 bg-blue-900/20 border border-blue-700/30 rounded-md">
        <h3 className="text-lg font-medium mb-2">EmailJS Troubleshooting Tips:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Make sure your Service ID, Template ID, and Public Key are correct</li>
          <li>Verify that your EmailJS account is active and has available email credits</li>
          <li>Check that your template has all the required variables: to_email, to_name, from_name, otp, message, subject</li>
          <li>Email delivery can sometimes be delayed or blocked by spam filters</li>
          <li>For OTP templates, keep the design simple to ensure compatibility</li>
        </ul>
      </div>
    </div>
  );
}