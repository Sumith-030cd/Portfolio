// This is a debug utility to help debug EmailJS issues
// It shows the EmailJS configuration and provides methods to test the connection

import emailjs from '@emailjs/browser';

// EmailJS configuration
const SERVICE_ID = 'service_0xiroue';
const OTP_TEMPLATE_ID = 'template_b9q2b9p'; 
const PUBLIC_KEY = 'La0Ub6IbjB-NQmJvY';

// Initialize EmailJS
const initEmailJS = () => {
  try {
    emailjs.init({
      publicKey: PUBLIC_KEY,
    });
    console.log('✅ EmailJS initialized successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to initialize EmailJS:', error);
    return false;
  }
};

// Test sending an OTP email
const testSendOTP = async (email: string) => {
  try {
    // Generate a test OTP
    const testOTP = Math.floor(100000 + Math.random() * 900000).toString();
    
    console.log('📤 Attempting to send test OTP to:', email);
    console.log('Using service ID:', SERVICE_ID);
    console.log('Using template ID:', OTP_TEMPLATE_ID);
    
    const templateParams = {
      to_email: email,
      to_name: 'Test User',
      otp: testOTP,
      from_name: 'EmailJS Debug Tool'
    };
    
    const result = await emailjs.send(
      SERVICE_ID,
      OTP_TEMPLATE_ID,
      templateParams
    );
    
    console.log('✅ Test OTP sent successfully!', result);
    return true;
  } catch (error) {
    console.error('❌ Failed to send test OTP:', error);
    return false;
  }
};

// Export the functions and configuration
export const EmailJSDebug = {
  init: initEmailJS,
  testSend: testSendOTP,
  config: {
    serviceId: SERVICE_ID,
    templateId: OTP_TEMPLATE_ID,
    publicKey: PUBLIC_KEY
  }
};

export default EmailJSDebug;