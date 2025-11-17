# Sebastian Chirinos - Portfolio Website

A modern, interactive personal portfolio website built with Next.js 14, TypeScript, and Tailwind CSS. Features smooth animations, dark mode support, and full responsive design.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Smooth Animations**: Framer Motion for beautiful scroll-triggered animations
- **Dark Mode**: Toggle between light and dark themes with localStorage persistence
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Interactive Components**: Hover effects, smooth scrolling, timeline views
- **Contact Form**: Client-side validation with toast notifications
- **SEO Optimized**: Meta tags, semantic HTML, and accessibility features

## 📋 Sections

- **Hero**: Prominent introduction with call-to-action buttons
- **About**: Professional summary and highlights
- **Education**: Academic credentials and certifications
- **Experience**: Professional work history with interactive timeline
- **Projects**: Portfolio projects with tags
- **Skills**: Technical skills with proficiency bars and certifications
- **Contact**: Contact form and direct contact information
- **Footer**: Social links and copyright

## 🛠️ Installation

1. **Clone or navigate to the repository:**
   ```bash
   cd sebastian-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Project Structure

```
sebastian-portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── ThemeProvider.tsx   # Dark mode context
│   ├── NavBar.tsx          # Navigation with smooth scroll
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Education.tsx       # Education & certifications
│   ├── Experience.tsx      # Work experience timeline
│   ├── Projects.tsx        # Projects showcase
│   ├── Skills.tsx          # Skills with progress bars
│   ├── Contact.tsx         # Contact form
│   └── Footer.tsx          # Footer component
├── public/
│   └── resume.pdf          # Resume file (placeholder)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.mjs
```

## 🎨 Customization

### Update Personal Information

1. **Contact Details**: Edit `components/Contact.tsx` to update email, phone, and LinkedIn
2. **Resume**: Replace `public/resume.pdf` with your actual resume
3. **Content**: Modify the data objects in each component to reflect your information

### Styling

- **Colors**: Update `tailwind.config.ts` to change the color scheme
- **Fonts**: Modify `app/layout.tsx` to use different fonts
- **Animations**: Adjust timing and effects in component files

## 🚀 Deployment on Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Run deployment:
   ```bash
   vercel
   ```

3. Follow the prompts to link your project
4. Your site will be live at the provided URL

### Environment Variables

This project doesn't require any environment variables for basic functionality. If you integrate a backend for the contact form, add them in your Vercel project settings.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🔧 Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

This is a personal portfolio project, but feel free to fork it and customize it for your own use!

## 📄 License

MIT License - feel free to use this template for your own portfolio.

## 📧 Contact

For questions or opportunities, reach out via:
- Email: sebastian.chirinos@example.com
- LinkedIn: [linkedin.com/in/sebastian-chirinos](https://linkedin.com/in/sebastian-chirinos)

---

Built with ❤️ by Sebastian Chirinos
