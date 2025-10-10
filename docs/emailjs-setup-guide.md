# How to Set Up EmailJS for Your Contact Form

This guide will walk you through the process of configuring EmailJS to enable email verification and form submissions for your contact form.

## Step 1: Create an EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account (200 free emails/month)
3. Log in to your dashboard

## Step 2: Connect an Email Service

1. In your EmailJS dashboard, click on **Email Services** in the sidebar
2. Click the **Add New Service** button
3. Choose your email provider:
   - Gmail
   - Outlook
   - Yahoo
   - Or another supported provider
4. Follow the authentication steps to connect your email account
5. Give your service a name (e.g., "Contact Form")
6. Note the **Service ID** that appears (looks like `service_abc123`)

## Step 3: Create Email Templates

You need to create two templates:

### Template 1: OTP Verification Email

1. In your dashboard, click on **Email Templates** in the sidebar
2. Click the **Create New Template** button
3. Name it "OTP Verification"
4. Design your template using these variables:
   - `{{to_name}}`: The recipient's name
   - `{{to_email}}`: The recipient's email
   - `{{otp}}`: The verification code
   - `{{from_name}}`: Your site name
5. Example template:
```html
<h2>Email Verification</h2>
<p>Hello {{to_name}},</p>
<p>Your verification code is: <strong>{{otp}}</strong></p>
<p>This code will expire in 10 minutes.</p>
<p>If you didn't request this code, please ignore this email.</p>
<p>Best regards,<br>{{from_name}}</p>
```
6. Click **Save** and note the **Template ID** (looks like `template_xyz789`)

### Template 2: Contact Form Submission

1. Create another template for receiving contact form messages
2. Name it "Contact Form Submission"
3. Design your template using these variables:
   - `{{from_name}}`: Sender's name
   - `{{from_email}}`: Sender's email
   - `{{subject}}`: Message subject
   - `{{message}}`: The actual message
4. Example template:
```html
<h2>New Contact Form Message</h2>
<p><strong>From:</strong> {{from_name}} ({{from_email}})</p>
<p><strong>Subject:</strong> {{subject}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
```
5. Click **Save** and note the **Template ID**

## Step 4: Get Your API Key

1. In your dashboard, click on **Account** in the sidebar
2. Click on **API Keys**
3. Copy your **Public Key** (looks like `user_AbCdEf123456`)

## Step 5: Update Your Code

Open the `ContactForm.jsx` file and update these values:

```javascript
const SERVICE_ID = 'YOUR_SERVICE_ID';      // e.g., 'service_abc123'
const OTP_TEMPLATE_ID = 'YOUR_OTP_TEMPLATE_ID';    // e.g., 'template_xyz789'
const MESSAGE_TEMPLATE_ID = 'YOUR_MESSAGE_TEMPLATE_ID';  // e.g., 'template_123abc'
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';      // e.g., 'user_AbCdEf123456'

// Set to false after filling in your credentials
const DEV_MODE = false;
```

## Step 6: Test Your Implementation

1. Save your changes and refresh the page
2. Fill out the contact form with your email
3. Click "Send OTP" and check your inbox for the verification code
4. Enter the code and complete the form submission

## Troubleshooting

If you encounter issues:

1. **Emails not sending:**
   - Check your email provider's spam settings
   - Verify the service is connected properly in EmailJS dashboard

2. **Error messages:**
   - Check the browser console for specific error messages
   - Verify that your template variables match what's being sent

3. **Rate limits:**
   - Free accounts have limited emails per month
   - Check your usage in the EmailJS dashboard

4. **Template issues:**
   - Ensure template IDs match exactly what's in your code
   - Check for typos in variable names

## Security Considerations

- The current implementation uses client-side code which exposes your public key
- For production sites with high traffic, consider moving to a server-side implementation
- Add rate limiting for the OTP function to prevent abuse