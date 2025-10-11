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
      
      // Add extended template info
      addLog(`ℹ️ Service ID: ${serviceId}`);
      addLog(`ℹ️ Template ID: ${templateId}`);
      
      // Template configuration recommendations
      addLog('📝 Your Template Configuration:');
      addLog('1. "To Email" field uses {{email}} - make sure to send email parameter');
      addLog('2. "From Email" uses default email address from EmailJS');
      addLog('3. "Reply To" is set to sumithsuvarna78@gmail.com');
      addLog('4. Make sure all required parameters are included in your code');
      addLog('5. For OTP verification, ensure otp parameter is included');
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
      // First validate EmailJS is properly initialized
      addLog('🔍 Validating EmailJS library before sending...');
      
      if (typeof emailjs !== 'object' || emailjs === null) {
        throw new Error('EmailJS library not properly loaded');
      }
      
      addLog(`📚 EmailJS available methods: ${Object.keys(emailjs).join(', ')}`);
      
      // Re-initialize to be safe
      emailjs.init(publicKey);
      addLog('✅ EmailJS re-initialized with public key');
      
      // Generate test OTP
      const testOTP = Math.floor(100000 + Math.random() * 900000).toString();
      
      // Log recipient email for debugging
      addLog(`🔍 Using recipient email: "${email}"`);
      
      // Prepare template parameters
      const templateParams = {
        // Your template uses {{email}} for recipient
        email: email,
        
        // EXACT variables from your template
        passcode: testOTP,  // Your template uses {{passcode}} for the OTP
        time: new Date(Date.now() + 15 * 60000).toLocaleTimeString(), // 15 minutes from now
        
        // Replace [Company Name] placeholders
        company_name: 'Sumith V Suvarna',
        
        // Essential parameters
        to_name: 'Test User',
        from_name: 'EmailJS Debug Tool',
        message: `This is a test message from the EmailJS Debug Tool. Your verification code is: ${testOTP}`,
        subject: 'Test Email from Portfolio',
        user_name: 'Test User',
        reply_to: 'sumithsuvarna78@gmail.com',  // Your specific reply-to address
      };

      addLog(`📤 Attempting to send test email to ${email} with OTP: ${testOTP}`);
      addLog(`📋 Using serviceId: ${serviceId}, templateId: ${templateId}, publicKey: ${publicKey}`);
      addLog(`📋 Template parameters: ${JSON.stringify(templateParams, null, 2)}`);
      
      // Verify that recipient is properly set
      if (!email || email.trim() === '') {
        throw new Error('Recipient email address is empty');
      }
      
      // Check common issues before sending
      addLog('🔍 Running pre-flight checks...');
      
      if (!serviceId || serviceId.trim() === '') {
        throw new Error('Service ID cannot be empty');
      }
      
      if (!templateId || templateId.trim() === '') {
        throw new Error('Template ID cannot be empty');
      }
      
      if (!publicKey || publicKey.trim() === '') {
        throw new Error('Public Key cannot be empty');
      }
      
      addLog('✅ Pre-flight checks passed, proceeding to send email');

      // Send the test email
      addLog('📨 Calling emailjs.send()...');
      const response = await emailjs.send(
        serviceId, 
        templateId, 
        templateParams,
        publicKey
      );

      setStatus(`Success! Status: ${response.status}, Text: ${response.text}`);
      addLog(`✅ Email sent successfully! Status: ${response.status}, Text: ${response.text}`);
      addLog(`✅ Full response: ${JSON.stringify(response, null, 2)}`);
    } catch (error: unknown) {
      // Extended error logging
      addLog(`❌ Error type: ${typeof error}`);
      
      // Try to extract meaningful information from the error
      let errorDetails = 'No details available';
      if (error !== null && typeof error === 'object') {
        try {
          errorDetails = JSON.stringify(error, null, 2);
          addLog(`❌ Error details: ${errorDetails}`);
          
          // Log available properties on the error object
          const properties = Object.getOwnPropertyNames(error);
          addLog(`❌ Error properties: ${properties.join(', ')}`);
          
          // Try to extract specific properties that might exist
          if ('message' in error) addLog(`❌ Error message: ${String((error as {message: unknown}).message)}`);
          if ('name' in error) addLog(`❌ Error name: ${String((error as {name: unknown}).name)}`);
          if ('code' in error) addLog(`❌ Error code: ${String((error as {code: unknown}).code)}`);
          if ('status' in error) addLog(`❌ Error status: ${String((error as {status: unknown}).status)}`);
        } catch (jsonError) {
          errorDetails = 'Error object could not be stringified';
          addLog(`❌ Error parsing error object: ${jsonError instanceof Error ? jsonError.message : 'Unknown error'}`);
        }
      }
      
      // Special handling for empty error objects
      if (error !== null && typeof error === 'object' && Object.keys(error).length === 0) {
        addLog(`⚠️ Empty error object received. This often indicates a CORS, network, or API key issue.`);
        addLog(`⚠️ Check browser console for additional network errors.`);
      }
      
      // Check for specific recipient errors
      const errorString = String(error);
      if (errorString.includes('recipients') || errorString.includes('address is empty')) {
        addLog(`⚠️ RECIPIENT ADDRESS ERROR DETECTED: ${errorString}`);
        addLog(`⚠️ This indicates that your EmailJS template is expecting a recipient address parameter but didn't find it.`);
        addLog(`⚠️ Please check your template configuration in the EmailJS dashboard.`);
        addLog(`⚠️ Common fixes:`);
        addLog(`  1. Set the "To Email" field in the template to {{to_email}} or other dynamic variable`);
        addLog(`  2. Ensure the template is expecting the same parameter name we're sending (to_email, email, recipient, etc.)`);
        addLog(`  3. Check if your EmailJS service requires additional verification for new recipients`);
      }
      
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setStatus(`Failed: ${errorMessage}`);
      
      // Suggest solutions based on common issues
      addLog('🔧 Troubleshooting suggestions:');
      addLog('1. Verify your EmailJS account is active and has available email credits');
      addLog('2. Check that CORS is properly configured in your EmailJS dashboard');
      addLog('3. Ensure your Service ID, Template ID and Public Key are correct');
      addLog('4. Verify your template has all the required variables');
      addLog('5. Try using a different email provider (Gmail, Outlook, etc.)');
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
        <h3 className="text-lg font-medium mb-2">EmailJS Troubleshooting Guide:</h3>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-blue-300">Common Issues:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Make sure your Service ID, Template ID, and Public Key are correct</li>
              <li>Verify that your EmailJS account is active and has available email credits</li>
              <li>Check that your template has all the required variables: to_email, to_name, from_name, otp, message, subject</li>
              <li>Email delivery can sometimes be delayed or blocked by spam filters</li>
              <li>For OTP templates, keep the design simple to ensure compatibility</li>
            </ul>
          </div>
          
          <div className="p-3 border border-red-400/30 bg-red-900/30 rounded-md">
            <h4 className="font-semibold text-red-300">Recipient Address Empty Error:</h4>
            <p className="text-sm">If you see &quot;The recipients address is empty&quot; error, check these settings:</p>
            <ul className="list-disc list-inside space-y-1 text-sm mt-1">
              <li>In the EmailJS template settings, check the &quot;To Email&quot; field configuration</li>
              <li>Your template uses <code>{'{{email}}'}</code> for recipient address</li>
              <li>Make sure you&apos;re sending <code>email</code> parameter (not <code>to_email</code>)</li>
              <li>Ensure the email address being used is valid and properly formatted</li>
              <li>From email is set to default and Reply-to is set to sumithsuvarna78@gmail.com</li>
            </ul>
          </div>
          
          <div className="p-3 border border-yellow-400/30 bg-yellow-900/30 rounded-md mt-4">
            <h4 className="font-semibold text-yellow-300">Email Template Variables:</h4>
            <p className="text-sm">Your template uses these specific variables:</p>
            <ul className="list-disc list-inside space-y-1 text-sm mt-1">
              <li><code>{'{{passcode}}'}</code> - For the OTP verification code</li>
              <li><code>{'{{time}}'}</code> - For the expiration time (15 minutes from now)</li>
              <li><code>{'{{company_name}}'}</code> - To replace [Company Name] placeholders</li>
              <li><code>{'{{email}}'}</code> - For the recipient email address</li>
              <li>We&apos;re now sending all these specific variables to match your template</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-blue-300">Empty Error Objects:</h4>
            <p className="text-sm">If you see an empty error object <code>{"{}"}</code>, this typically indicates one of these issues:</p>
            <ul className="list-disc list-inside space-y-1 text-sm mt-1">
              <li>CORS configuration problems in your EmailJS dashboard</li>
              <li>Network connectivity issues or firewall blocking</li>
              <li>Invalid API key or authentication failure</li>
              <li>Rate limiting from the EmailJS service</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-blue-300">Template Parameters:</h4>
            <p className="text-sm">Ensure your templates and code use the same parameter names. Common parameters include:</p>
            <ul className="list-disc list-inside space-y-1 text-sm mt-1">
              <li><code>to_email</code> - The recipient&apos;s email address</li>
              <li><code>to_name</code> - The recipient&apos;s name</li>
              <li><code>from_name</code> - The sender&apos;s name (for the &quot;From&quot; field)</li>
              <li><code>from_email</code> - The sender&apos;s email (for the &quot;From&quot; field)</li>
              <li><code>subject</code> - The email subject line</li>
              <li><code>message</code> - The main email content</li>
              <li><code>otp</code> - One-Time Password for verification</li>
              <li><code>reply_to</code> - The email address to use for replies</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}