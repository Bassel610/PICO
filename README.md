# 🥬 Pico - Fresh Organic Produce Delivery

<div align="center">

![Pico Logo](src/assets/Pico.png)

**A modern, responsive e-commerce React application for fresh organic produce delivery**

[![CI](https://github.com/Bassel610/PICO/actions/workflows/ci.yml/badge.svg)](https://github.com/Bassel610/PICO/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19.0.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.1.0-646CFF.svg)](https://vitejs.dev/)
[![Material-UI](https://img.shields.io/badge/Material--UI-6.4.3-0081CB.svg)](https://mui.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[🚀 Live Demo](https://picco.netlify.app) | [📖 Documentation](docs/README.md) | [👥 User Guide](docs/USER_GUIDE.md) | [🛠️ Dev Guide](docs/DEVELOPMENT.md) | [🚀 Deploy Guide](docs/DEPLOYMENT.md)

</div>

---

## 📋 Table of Contents

- [✨ Features](#-features)
- [🚀 Quick Start](#-quick-start)
- [📦 Installation](#-installation)
- [🛠️ Development](#️-development)
- [🏗️ Build & Deployment](#️-build--deployment)
- [📁 Project Structure](#-project-structure)
- [🎨 UI/UX Design](#-uiux-design)
- [⚡ Performance](#-performance)
- [🔧 Configuration](#-configuration)
- [🧪 Testing](#-testing)
- [📱 Mobile Optimization](#-mobile-optimization)
- [🛡️ Security](#️-security)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)

## ✨ Features

### 🛒 **E-commerce Core**
- **Product Catalog**: Browse 100+ products across 5 categories
- **Smart Search**: Real-time search with autocomplete and filters
- **Advanced Filtering**: Filter by category, price, rating, and availability
- **Pagination**: Efficient browsing with 12 products per page
- **Product Details**: Comprehensive product information with image galleries
- **Shopping Cart**: Add, remove, update quantities with persistent storage
- **Wishlist**: Save favorite products for later
- **Checkout Process**: Complete order flow with shipping and payment

### 👤 **User Experience**
- **Authentication**: Secure login/register with session management
- **User Profiles**: Manage personal information and preferences
- **Order History**: Track past orders and order status
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Touch Optimizations**: Enhanced mobile interactions
- **Dark Mode Support**: Automatic theme detection
- **Accessibility**: WCAG 2.1 AA compliant

### ⚡ **Technical Excellence**
- **Performance**: 90+ Lighthouse score with code splitting
- **Caching**: Smart API caching with 5-minute TTL
- **Error Handling**: Comprehensive error boundaries
- **SEO Optimized**: Meta tags and structured data
- **PWA Ready**: Service worker and offline support
- **Modern Stack**: React 19, Vite 6, Material-UI 6

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd my-react-app

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Setup
```bash
# Copy environment template
cp .env.example .env.local

# Edit .env.local with your configuration
```

## 📦 Build & Deployment

### Local Build
```bash
# Development build
npm run build

# Production build
npm run build:prod

# Preview build
npm run preview
```

### Deploy to Netlify

#### Option 1: Automatic Deployment (Recommended)
1. Push your code to GitHub/GitLab
2. Connect your repository to Netlify
3. Netlify will automatically build and deploy using `netlify.toml`

#### Option 2: Manual Deployment
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
npm run deploy:netlify
```

#### Option 3: Drag & Drop
```bash
# Build the project
npm run build:prod

# Upload the 'dist' folder to Netlify dashboard
```

## 🛠️ Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:prod` - Build with production optimizations
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run clean` - Clean build directory

### Project Structure
```
src/
├── Component/          # Reusable UI components
├── Context/           # React Context providers
├── pages/             # Page components
├── services/          # API and business logic
├── Shared/            # Shared components (Navbar, Footer)
├── styles/            # CSS and styling
├── theme/             # Material-UI theme configuration
├── utils/             # Utility functions
└── Views/             # View components
```

## 🔧 Configuration

### Environment Variables
See `.env.example` for all available configuration options.

### Build Optimization
The app includes several performance optimizations:
- Code splitting by vendor and feature
- Tree shaking for unused code elimination
- Asset optimization and compression
- Lazy loading for images and components
- Service worker for caching (configurable)

### Browser Support
- Modern browsers (ES2015+)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Progressive Web App features

## 📊 Performance

### Lighthouse Scores (Target)
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 90+

### Bundle Size
- Vendor chunk: ~200KB (gzipped)
- App chunk: ~100KB (gzipped)
- Total initial load: ~300KB (gzipped)

## 🐛 Troubleshooting

### Common Issues

1. **Build fails on Netlify**
   - Check Node.js version in `netlify.toml`
   - Verify all dependencies are in `package.json`

2. **Images not loading**
   - Ensure images are in `public/` directory
   - Check image paths are relative to public

3. **API calls failing**
   - Verify API endpoints in environment variables
   - Check CORS configuration

### Debug Mode
Set `VITE_DEBUG_MODE=true` in your environment to enable debug logging.

## 📚 Documentation

Comprehensive documentation is available in the `docs/` directory:

### 👥 For Users
- **[User Guide](docs/USER_GUIDE.md)** - Complete shopping guide and app usage
- **[FAQ](docs/FAQ.md)** - Frequently asked questions and troubleshooting

### 🛠️ For Developers
- **[Development Guide](docs/DEVELOPMENT.md)** - Setup, coding standards, and workflow
- **[Component Documentation](docs/COMPONENTS.md)** - React component reference
- **[API Documentation](docs/API.md)** - API integration and data flow

### 🚀 For Deployment
- **[Deployment Guide](docs/DEPLOYMENT.md)** - Build and deployment instructions
- **[Performance Guide](docs/PERFORMANCE.md)** - Optimization strategies
- **[Security Guide](docs/SECURITY.md)** - Security implementation

### 📖 Complete Documentation
Visit **[docs/README.md](docs/README.md)** for the complete documentation index.

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

Please read our [Development Guide](docs/DEVELOPMENT.md) for coding standards and workflow.

## 📞 Support

### For Users
- **User Guide**: [docs/USER_GUIDE.md](docs/USER_GUIDE.md)
- **Email**: support@pico-fresh.com
- **FAQ**: [docs/FAQ.md](docs/FAQ.md)

### For Developers
- **Development Guide**: [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md)
- **GitHub Issues**: Report bugs and request features
- **Component Docs**: [docs/COMPONENTS.md](docs/COMPONENTS.md)
