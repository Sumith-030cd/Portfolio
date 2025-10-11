# Portfolio Website

A modern, responsive portfolio website built with Next.js, featuring a dark GitHub-inspired theme, smooth animations, interactive contact form with email verification, and professional design.

## 🚀 Features

- **Dark Theme**: GitHub-inspired dark theme (#0d1117 background, #c9d1d9 text)
- **Modern Design**: Clean, minimal, and professional layout
- **Smooth Animations**: Powered by Framer Motion for engaging user experience
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Performance Optimized**: Built with Next.js for optimal performance
- **SEO Friendly**: Proper meta tags and structured data

## 🛠 Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Inter

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and theme
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── Navbar.tsx          # Navigation component
│   ├── Hero.tsx            # Hero/landing section
│   ├── About.tsx           # About section
│   ├── Skills.tsx          # Skills showcase
│   ├── Projects.tsx        # Projects portfolio
│   ├── Journey.tsx         # Timeline/journey
│   ├── Contact.tsx         # Contact form with email verification
│   ├── Footer.tsx          # Footer component
│   ├── EmailJSDebugger.tsx # Tool for testing EmailJS integration
│   └── utils/
│       └── validation.ts   # Utility functions for form validation
```

## 🎨 Sections

1. **Hero Section**: Animated introduction with typing effect
2. **Navigation**: Sticky navbar with smooth scroll
3. **About**: Personal introduction with highlighted achievements
4. **Skills**: Tech stack organized by categories
5. **Projects**: Featured projects with live demos and source code
6. **Journey**: Timeline of career milestones
7. **Contact**: Secure contact form with email verification via OTP
8. **Footer**: Simple footer with quick links

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Personal Information
Update the following files with your information:
- `src/components/Hero.tsx` - Name and introduction
- `src/components/About.tsx` - Bio and background
- `src/components/Skills.tsx` - Your tech stack
- `src/components/Projects.tsx` - Your projects
- `src/components/Journey.tsx` - Your career timeline
- `src/components/Contact.tsx` - Contact information
- `src/app/layout.tsx` - Meta tags and SEO

### Resume
Add your resume file to the `public/` folder and name it `resume.pdf`

### Project Images
Add your project screenshots to the `public/` folder and update the image paths in `Projects.tsx`

### Social Links
Update social media links in the `Contact.tsx` component

## 🎨 Color Theme

The portfolio uses a GitHub-inspired dark theme:
- **Background**: `#0d1117`
- **Text**: `#c9d1d9`
- **Primary**: `#58a6ff` (GitHub blue)
- **Cards**: `#161b22`
- **Borders**: `#30363d`

You can customize these colors in `tailwind.config.ts`

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🛠️ VS Code Integration

This project includes VS Code tasks to streamline development:

1. **Start Development Server Task**: Run the development server directly from VS Code
   - Press `Ctrl+Shift+P` and search for "Tasks: Run Task"
   - Select "Start Development Server"

2. **Recommended Extensions**:
   - ES7+ React/Redux/React-Native snippets
   - Tailwind CSS IntelliSense
   - ESLint
   - Prettier - Code formatter

## 📋 Portfolio Project Checklist

Use this checklist to ensure your portfolio is complete:

- [x] Verify that the copilot-instructions.md file in the .github directory is created
- [x] Clarify Project Requirements
- [x] Scaffold the Project
- [x] Customize the Project
- [x] Install Required Extensions
- [x] Compile the Project
- [x] Create and Run Task
- [x] Launch the Project
- [x] Ensure Documentation is Complete

## 📧 EmailJS Integration

This portfolio includes email functionality for the contact form using EmailJS, with a robust email verification system via OTP (One-Time Password). To protect your credentials and ensure proper functionality, follow these steps:

### Environment Variables Setup

1. **Create a `.env.local` file** in the root directory with the following variables:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

2. **EmailJS Template Requirements:**
   Your EmailJS template should include these variables:
   - `{{to_email}}` - Recipient email address
   - `{{to_name}}` - Recipient name
   - `{{from_name}}` - Sender name
   - `{{from_email}}` - Sender email
   - `{{subject}}` - Email subject
   - `{{message}}` - Email message
   - `{{otp}}` - For verification emails
   - `{{reply_to}}` - Reply-to email address

3. **Contact Form Email Verification Flow:**
   - The user enters their email address and clicks "Verify Email"
   - A 6-digit OTP is generated and sent to the user's email
   - The user enters the OTP to verify their email address
   - Once verified, the user can send their message
   - This prevents spam and ensures the user owns the email address

4. **Testing EmailJS Setup:**
   - Visit `/email-debug` route in your application to access the EmailJSDebugger
   - Enter your email address to test the connection
   - Check for any errors in the console logs
   - In development mode, the OTP is also displayed in browser alerts for testing purposes

### Vercel Deployment with EmailJS

1. **Set up environment variables in Vercel:**
   - Go to your Vercel project dashboard
   - Navigate to Settings > Environment Variables
   - Add the same variables as in your `.env.local` file:
     ```
     NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
     NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
     NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
     ```

2. **Add your deployed domain to EmailJS allowed domains:**
   - Log in to your EmailJS dashboard
   - Go to "Integration" or "Settings"
   - Add your Vercel deployment domain (e.g., `your-portfolio.vercel.app`)

## 📦 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set up environment variables (see EmailJS Integration section)
4. Deploy automatically

### Other Platforms
The portfolio can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean
- AWS

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion