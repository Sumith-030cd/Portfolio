# EmailJS Setup Guide for Contact Form

## 1. Create an EmailJS Account
1. Go to [EmailJS](https://www.emailjs.com/) and create an account or log in
2. Set up an email service (Gmail, Outlook, etc.)

## 2. Create Email Templates

### OTP Template
Create a template for sending OTP codes with the following parameters:
- `to_email`: Recipient email address
- `to_name`: Recipient name
- `otp`: The generated OTP code
- `from_name`: Your name or website name

Example template:
```html
<h2>Email Verification</h2>
<p>Hello {{to_name}},</p>
<p>Your verification code is: <strong>{{otp}}</strong></p>
<p>This code will expire in 10 minutes.</p>
<p>If you didn't request this code, you can ignore this email.</p>
<p>Best regards,<br>{{from_name}}</p>
```

### Message Template
Create a template for receiving contact form messages:
- `from_name`: Sender's name
- `from_email`: Sender's email
- `subject`: Message subject
- `message`: The actual message

Example template:
```html
<h2>New Contact Form Message</h2>
<p><strong>From:</strong> {{from_name}} ({{from_email}})</p>
<p><strong>Subject:</strong> {{subject}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
```

## 3. Update Configuration in ContactForm.jsx

Replace these placeholder values with your actual EmailJS credentials:

```javascript
// EmailJS service credentials
const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID';  // Replace with your EmailJS service ID
const OTP_TEMPLATE_ID = 'YOUR_OTP_TEMPLATE_ID';  // Replace with your EmailJS template ID for OTP
const MESSAGE_TEMPLATE_ID = 'YOUR_MESSAGE_TEMPLATE_ID';  // Replace with your EmailJS template ID for messages
const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY';  // Replace with your EmailJS public key
```

You can find these values in your EmailJS dashboard:
- Service ID: Under "Email Services"
- Template IDs: Under "Email Templates"
- Public Key: Under "Account" > "API Keys"

## 4. Testing the Form

1. Fill in the contact form with a valid email
2. Click "Send OTP"
3. Check your email for the verification code
4. Enter the code in the form and click "Verify"
5. Once verified, complete the form and submit

## 5. Security Considerations

- The current implementation uses the EmailJS browser SDK, which exposes your public key
- For production, consider creating a server-side API endpoint to handle EmailJS interactions
- Set up rate limiting to prevent abuse of the OTP feature