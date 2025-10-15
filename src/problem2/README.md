# Switcheo Currency Swap - Problem 2

A modern, interactive currency swap form built with **Vite** for the Switcheo interview challenge.

## 🚀 Features

- **32+ Tokens** from Switcheo ecosystem
- **Real-time Price API** integration
- **Modern UI/UX** with glassmorphism design
- **Interactive Token Selection** with search
- **Input Validation** and error handling
- **Loading States** and animations
- **Responsive Design** for mobile/desktop
- **Vite Development** with hot reload

## 🛠️ Tech Stack

- **Vite** - Fast build tool and dev server
- **Vanilla JavaScript** - ES6 modules
- **CSS3** - Modern styling with animations
- **Font Awesome** - Icons
- **Google Fonts** - Inter font family

## 📦 Installation

```bash
# Navigate to problem2 directory
cd src/problem2

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎯 Development

### Start Development Server
```bash
npm run dev
```
- Opens at `http://localhost:3000`
- Hot module replacement enabled
- Fast refresh for instant updates

### Build for Production
```bash
npm run build
```
- Optimized bundle in `dist/` folder
- Minified CSS and JavaScript
- Asset optimization

### Preview Production Build
```bash
npm run preview
```
- Serves production build locally
- Opens at `http://localhost:4173`

## 🔧 Configuration

### Vite Config (`vite.config.js`)
- **Port**: 3000 (dev), 4173 (preview)
- **Auto-open**: Browser opens automatically
- **Source maps**: Enabled for debugging
- **Minification**: Terser for production
- **Asset optimization**: Automatic chunking

### Package.json Scripts
- `dev` - Start development server
- `build` - Build for production
- `preview` - Preview production build
- `serve` - Alias for preview

## 🌟 Key Features

### Token Management
- **32 tokens** from Switcheo ecosystem
- **Official icons** from Switcheo repository
- **Real-time prices** from API
- **Search functionality** in token modal

### User Experience
- **Smooth animations** and transitions
- **Loading states** with spinners
- **Error handling** with user feedback
- **Success notifications**
- **Mobile-responsive** design

### Development Experience
- **Vite HMR** for instant updates
- **ES6 modules** for clean code
- **Source maps** for debugging
- **Fast build times** with Vite

## 📱 Responsive Design

- **Mobile-first** approach
- **Flexible layouts** for all screen sizes
- **Touch-friendly** interactions
- **Optimized performance** on mobile

## 🎨 Design System

- **Color Palette**: Purple/blue gradient theme
- **Typography**: Inter font family
- **Icons**: Font Awesome 6.0
- **Animations**: CSS3 transitions and keyframes
- **Glassmorphism**: Modern UI effects

## 🔗 API Integration

- **Switcheo Price API**: `https://interview.switcheo.com/prices.json`
- **Token Icons**: `https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/`
- **Fallback data** for offline development
- **Error handling** for API failures

## 📁 Project Structure

```
src/problem2/
├── index.html          # Main HTML file
├── main.js            # JavaScript entry point
├── style.css          # CSS styles
├── package.json       # Dependencies and scripts
├── vite.config.js     # Vite configuration
└── README.md          # This file
```

## 🚀 Deployment

The built files in `dist/` folder can be deployed to any static hosting service:

- **Netlify** - Drag and drop deployment
- **Vercel** - Git-based deployment
- **GitHub Pages** - Free hosting
- **AWS S3** - Scalable hosting

## 💡 Bonus Features

- ✅ **Vite integration** for fast development
- ✅ **ES6 modules** for modern JavaScript
- ✅ **Hot module replacement** for instant updates
- ✅ **Optimized builds** for production
- ✅ **Source maps** for debugging
- ✅ **Asset optimization** for performance

## 🎯 Interview Notes

This implementation demonstrates:

1. **Modern tooling** with Vite
2. **Clean code architecture** with ES6 modules
3. **Professional UI/UX** design
4. **Real API integration** with error handling
5. **Responsive design** for all devices
6. **Performance optimization** with Vite
7. **Developer experience** with hot reload

Built for the Switcheo interview challenge - Problem 2.
