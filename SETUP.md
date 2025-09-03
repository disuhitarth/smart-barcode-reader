# 🚀 Setup Guide

## Quick Setup for Developers

### 1. Prerequisites Check

```bash
# Check Node.js version (required: 18.17.0+)
node --version

# Check npm version (required: 9.0.0+)
npm --version
```

### 2. Clone and Install

```bash
# Clone the repository
git clone https://github.com/yourusername/smart-barcode-reader.git
cd smart-barcode-reader

# Install dependencies (this may take a few minutes)
npm install

# Create local environment file
cp .env.example .env.local
```

### 3. Configure Environment (Optional)

Edit `.env.local` for AI features:

```bash
# For AI-powered insights (optional)
ANTHROPIC_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here

# For backend integration (when available)
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

### 4. Start Development

```bash
# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and grant camera permissions.

## 📱 Testing Checklist

After setup, verify these features work:

- [ ] **Camera Access**: App requests camera permission
- [ ] **QR Scanning**: Can detect and decode QR codes
- [ ] **Results Display**: Scan results appear in side panel
- [ ] **Copy Function**: Can copy scan results to clipboard
- [ ] **History**: Scanned codes save to history panel
- [ ] **Theme Toggle**: Dark/light mode switch works
- [ ] **Mobile View**: Responsive on mobile devices
- [ ] **PWA Install**: Can install as app on mobile

## 🐛 Common Issues

### Camera Not Working
```bash
# Ensure you're using HTTPS or localhost
# Check browser permissions
# Try different browsers (Chrome recommended)
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Check types
npm run type-check

# Restart development server
npm run dev
```

## 🚀 Deployment Ready

To deploy to production:

```bash
# Build for production
npm run build

# Test production build locally
npm start
```

## 📊 Performance Tips

- Use Chrome DevTools for debugging
- Test on actual mobile devices
- Check camera resolution settings
- Monitor bundle size with `npm run build`

---

**Need help?** Open an issue or check the main README.md