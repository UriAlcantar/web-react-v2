# 🌟 Uri Alcantar - Personal Portfolio

> **Senior FullStack Developer** | **React** • **Angular** • **Ionic** • **TypeScript**

A modern, responsive personal portfolio website showcasing my skills, experience, and projects. Built with React, TypeScript, and Tailwind CSS.

## ✨ Features

### 🎨 **Design & UX**
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Responsive Design**: Perfect on desktop, tablet, and mobile
- **Dark/Light Mode**: Toggle between themes with beautiful transitions
- **Multilingual**: English and Spanish support with easy language switching
- **Accessibility**: WCAG compliant with proper ARIA labels

### 🚀 **Technical Features**
- **React 18** with TypeScript for type safety
- **Tailwind CSS** for styling with custom design system
- **Vite** for fast development and building
- **Framer Motion** for smooth animations
- **Context API** for state management
- **Local Storage** for theme and language persistence

### 📱 **Components**
- **Hero Section**: Animated introduction with tech stack
- **Projects**: Showcase of recent work with detailed descriptions
- **Skills**: Interactive skill bars and certifications
- **Experience**: Professional timeline with achievements
- **Contact**: Multiple ways to get in touch
- **Language Selector**: Easy switching between English/Spanish
- **Theme Toggle**: Beautiful dark/light mode switch

## 🛠️ Tech Stack

### **Frontend**
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Framer Motion** - Animations

### **Development**
- **Vite** - Build tool
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **React Router** - Navigation

### **UI Components**
- **Shadcn/ui** - Component library
- **Radix UI** - Accessible primitives
- **Custom Design System** - Consistent theming

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/UriAlcantar/web-react-v2
   cd personal-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
# or
yarn build
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Shadcn/ui components
│   ├── Hero.tsx        # Hero section
│   ├── Projects.tsx    # Projects showcase
│   ├── Skills.tsx      # Skills section
│   ├── Experience.tsx  # Experience timeline
│   ├── Contact.tsx     # Contact form
│   ├── ThemeToggle.tsx # Theme switcher
│   └── LanguageSelector.tsx # Language switcher
├── contexts/           # React contexts
│   └── LanguageContext.tsx # Language state management
├── translations/       # Internationalization
│   └── index.ts       # English/Spanish translations
├── assets/            # Static assets
│   ├── hero-background.png
│   └── uri-logo.jpg
├── hooks/             # Custom hooks
├── lib/               # Utility functions
└── pages/             # Page components
```

## 🎨 Customization

### **Colors & Theme**
The design system uses CSS custom properties for easy theming:

```css
:root {
  --primary: 263 70% 50%;
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* ... more variables */
}
```

### **Adding New Languages**
1. Add translations to `src/translations/index.ts`
2. Update the language selector in `LanguageSelector.tsx`

### **Adding New Sections**
1. Create component in `src/components/`
2. Import and add to main page
3. Add translations if needed

## 🌐 Deployment

### **Vercel (Recommended)**
1. Connect your GitHub repository
2. Vercel will auto-detect Vite settings
3. Deploy with one click

### **Netlify**
1. Build the project: `npm run build`
2. Upload `dist` folder to Netlify
3. Configure build settings if needed

### **GitHub Pages**
1. Add `gh-pages` dependency
2. Configure in `package.json`
3. Deploy with `npm run deploy`

## 📝 Content Management

### **Updating Personal Info**
- **Hero Section**: Edit `src/components/Hero.tsx`
- **Projects**: Update `projects` array in `src/components/Projects.tsx`
- **Experience**: Modify `experiences` array in `src/components/Experience.tsx`
- **Skills**: Edit `skillCategories` in `src/components/Skills.tsx`

### **Adding New Projects**
```typescript
const projects = [
  {
    title: "Your Project",
    company: "Company Name",
    description: "Project description...",
    technologies: ["React", "TypeScript"],
    features: ["Feature 1", "Feature 2"],
    type: "web",
    icon: Globe,
    color: "text-blue-400"
  }
];
```

## 🔧 Development

### **Available Scripts**
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
```

### **Code Style**
- **TypeScript** for type safety
- **ESLint** for code quality
- **Prettier** for consistent formatting
- **Conventional commits** for git messages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Commit with conventional message: `git commit -m "feat: add new feature"`
5. Push to branch: `git push origin feature-name`
6. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Shadcn/ui** for beautiful components
- **Tailwind CSS** for utility-first styling
- **Lucide** for amazing icons
- **Vite** for fast development experience

## 📞 Contact

- **Email**: alcantar.uri.j@gmail.com
- **LinkedIn**: [Uri Alcantar](https://www.linkedin.com/in/uri-alcantar-avila/)
- **GitHub**: [@UriAlcantar](https://github.com/UriAlcantar)
- **Website**: [urialcantar.com](https://urialcantar.com)

---

⭐ **Star this repository if you found it helpful!**

Made with ❤️ by Uri Alcantar
