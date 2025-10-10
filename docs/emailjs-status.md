# EmailJS Status

## Current Setup:

- **Service ID**: service_0xiroue ✅
- **OTP Template ID**: template_b9q2b9p ✅
- **Public Key**: La0Ub6IbjB-NQmJvY ✅
- **Message Template ID**: ❌ Not yet created

## Next Steps:

1. Create the Contact Form Submission template in EmailJS
2. Update the MESSAGE_TEMPLATE_ID in ContactForm.jsx with the new template ID
3. Set DEV_MODE to false to enable full EmailJS functionality

## Test Mode:

You can test OTP verification while keeping form submissions in dev mode by modifying the handleSendOTP function in the component to use real EmailJS while keeping the handleSubmit function in dev mode.

## Template Variables:

### OTP Template:
- `{{to_email}}`: Recipient's email
- `{{to_name}}`: Recipient's name
- `{{otp}}`: The verification code
- `{{from_name}}`: Your site name

### Message Template (to create):
- `{{from_name}}`: Sender's name
- `{{from_email}}`: Sender's email
- `{{subject}}`: Message subject
- `{{message}}`: The actual message