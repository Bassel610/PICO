# 🥬 Pico - Fresh Organic Produce Delivery

A modern, responsive e-commerce React application for fresh organic produce delivery, built with Vite, Material-UI, and optimized for performance.

## ✨ Features

- 🛒 **Complete E-commerce Experience**: Product browsing, cart, checkout, user authentication
- 📱 **Mobile-First Design**: Fully responsive with touch optimizations
- 🎨 **Modern UI/UX**: Material-UI components with custom theming
- ⚡ **Performance Optimized**: Code splitting, lazy loading, caching
- 🔍 **Advanced Search & Filtering**: Real-time search with category filters
- 📄 **Pagination**: Efficient product browsing with pagination
- 💳 **Checkout Process**: Complete order flow with payment integration
- 👤 **User Management**: Authentication, profiles, order history
- ❤️ **Wishlist**: Save favorite products
- 🛡️ **Error Handling**: Comprehensive error boundaries and fallbacks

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

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## 📞 Support

For support, please contact [your-email@example.com] or create an issue in the repository.
