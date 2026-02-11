# ITSE-Estudiantil-Upgrade

Modern student portal for Instituto Tecnológico Superior Especializado (ITSE) - Panamá. A complete redesign of the legacy static HTML student portal using cutting-edge web technologies.

## 🎓 Overview

This project modernizes the ITSE student portal with a focus on:
- **Modern UI/UX**: Clean, intuitive interface with glassmorphism design
- **Performance**: Fast, responsive, and optimized for all devices
- **Accessibility**: WCAG 2.1 compliant for inclusive access
- **Animations**: Smooth micro-interactions using Framer Motion
- **Dynamic Backgrounds**: Animated pixel effects with Three.js

## ✨ Features

- **Student Dashboard**: Personalized view with academic information, GPA, credits progress
- **Academic History**: Comprehensive semester-by-semester grade tracking
- **Course Evaluations**: Interactive teacher and course evaluation system
- **Payment Management**: View and download payment receipts
- **Responsive Design**: Mobile-first approach that works on all screen sizes
- **Animated Backgrounds**: Custom PixelBlast effect with WebGL shaders

## 🛠️ Tech Stack

- **Framework**: React 18+ with Vite
- **Styling**: Tailwind CSS 4
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **3D Graphics**: Three.js with postprocessing
- **Icons**: Lucide React
- **Typography**: Helvetica/Helvetica Neue

## 🎨 Design

- **Colors**:
  - Primary Yellow: `#FFC107`
  - Primary Blue: `#10466A`
  - Dark Blue: `#0B2F47`
  - Pixel Grey: `#D1D5DB`
- **Design Patterns**: Glassmorphism, gradient accents, smooth transitions
- **Layout**: Header with cutout logo design, pill-style navigation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The application will open at `http://localhost:5173`

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Linting

```bash
# Run ESLint
npm run lint
```

## 📁 Project Structure

```
itse-portal/
├── src/
│   ├── assets/           # Images and static files
│   ├── components/
│   │   ├── layout/       # Header, Footer, Layout components
│   │   └── ui/           # Reusable UI components (PixelBlast, DecorativeX)
│   ├── pages/            # Page components (Dashboard, Historial, etc.)
│   ├── App.jsx           # Main app component with routing
│   ├── index.css         # Global styles and Tailwind imports
│   └── main.jsx          # App entry point
├── public/               # Public assets
└── package.json
```

## 🎯 Pages

1. **Dashboard** (`/dashboard`): Student overview with profile, GPA, credits
2. **Historial Académico** (`/historial`): Detailed academic history
3. **Evaluación Docente** (`/evaluacion-docente`): Teacher evaluation interface
4. **Mis Materias** (`/materias`): Current course enrollment
5. **Mi Boleta** (`/boleta`): Payment receipts and statements

## 🌐 Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## 📝 License

Educational project for ITSE - Instituto Tecnológico Superior Especializado, Panamá.

## 👥 Contributors

Developed as part of the D-IA-3-1 coursework.

## 🔗 Related

- Original static site: [Antigua folder](../Antigua/)
- Project vision: [goal.md](../goal.md)
