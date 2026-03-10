# FluxQR

A professional QR code generator, scanner, and management app built with React, Ionic, and Tailwind CSS. Features a premium dark glassmorphism UI with smooth animations and a comprehensive feature set.

![FluxQR](https://img.shields.io/badge/FluxQR-v3.0.0-6366f1?style=for-the-badge&labelColor=0c0e14)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=white)
![Ionic](https://img.shields.io/badge/Ionic-8.4-3880FF?style=flat-square&logo=ionic&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.4-646CFF?style=flat-square&logo=vite&logoColor=white)

---

## Features

### QR Code Generation
- **8 QR Types** — URL, Text, Phone, Email, WiFi, vCard, Social, Location
- **16 Color Presets** — One-click color schemes
- **5 Dot Styles** — Square, Rounded, Dots, Diamond, Star
- **5 Frame Styles** — Decorative borders and labels
- **4 Error Correction Levels** — L, M, Q, H
- **Logo Overlay** — Upload custom logos onto QR codes
- **Real-time Preview** — Live generation as you type

### QR Code Scanner
- **Camera Scanning** — Real-time QR detection using device camera
- **Image Upload** — Drag & drop or browse to scan from image files
- **Scan History** — Automatically saves last 50 scans with timestamps
- **Smart Detection** — Auto-identifies URLs vs plain text

### Templates
- **10 Pre-built Templates** — Restaurant, Event, Business Card, WiFi Guest, Social Profile, Store Location, Portfolio, YouTube, Feedback, App Download
- **6 Categories** — All, Business, Social, Personal, Events, Utility
- **One-click Save/Download** — Instant use from any template

### Library & Management
- **Save & Organize** — Name, rename, and manage your QR codes
- **Favorites System** — Bookmark important codes for quick access
- **Search & Filter** — Find codes by name, type, or favorites
- **Sort Options** — Newest, oldest, or alphabetical

### Export & Download
- **4 Formats** — PNG, SVG, JPG, PDF
- **Bulk Operations** — CSV upload for batch QR generation with ZIP download
- **Copy to Clipboard** — One-click image copy
- **Share** — Native share sheet support (on supported devices)

### Analytics & Insights
- **Scan Tracking** — Monitor how often your QR codes are scanned
- **Bar Charts** — Visual scan-over-time analysis (last 14 days)
- **Per-QR Breakdown** — Individual scan counts and last-scanned timestamps
- **Animated Counters** — Smooth number transitions

### Settings & Data
- **Export/Import Backup** — JSON backup and restore
- **Storage Stats** — See how much data you're using
- **Clear All Data** — Full reset option with confirmation

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18.3, JSX |
| **UI Framework** | Ionic React 8.4 |
| **Styling** | Tailwind CSS 3.4, Custom CSS |
| **Build Tool** | Vite 6.4 |
| **QR Generation** | qrcode 1.5 |
| **QR Scanning** | jsQR 1.4 |
| **PDF Export** | jsPDF 2.5 |
| **CSV Parsing** | PapaParse 5.4 |
| **ZIP Creation** | JSZip 3.10 |
| **Routing** | React Router 5.3 |
| **Icons** | 70+ custom SVG icons + Ionicons |

---

## Project Structure

```
src/
├── App.jsx                    # Root app with tab navigation
├── main.jsx                   # Entry point
├── index.css                  # Global styles & animations
├── components/
│   ├── Icons.jsx              # 70+ custom SVG icon components
│   ├── SplashScreen.jsx       # Animated loading screen
│   ├── FloatingParticles.jsx  # Background particle effects
│   ├── QRPreview.jsx          # Live QR code preview with copy/share
│   ├── QRForm.jsx             # Dynamic form for QR data input
│   ├── CustomizePanel.jsx     # Tabbed design customization panel
│   └── TypeSelector.jsx       # QR type selection grid
├── pages/
│   ├── GeneratePage.jsx       # Main QR code creator
│   ├── ScannerPage.jsx        # Camera & image QR scanner
│   ├── TemplatesPage.jsx      # Pre-built QR templates
│   ├── SavedPage.jsx          # Library of saved QR codes
│   ├── TrackingPage.jsx       # Scan analytics dashboard
│   ├── BulkPage.jsx           # Batch QR generation from CSV
│   └── SettingsPage.jsx       # App settings & data management
└── utils/
    ├── constants.js           # QR types, presets, templates, config
    ├── qrGenerator.js         # QR canvas rendering engine
    ├── storage.js             # localStorage persistence layer
    └── download.js            # PNG/SVG/JPG/PDF export utilities
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Mohsinhyder-developer/FluxQR.git
cd FluxQR

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The dev server will start at `http://localhost:5173`.

---

## Design

- **Dark Glassmorphism** — Frosted glass cards with blur and subtle borders
- **Gradient Accents** — Indigo → Violet → Pink gradient system
- **Animated Splash Screen** — Logo morph, letter-by-letter animation, orbiting particles, ripple rings
- **Micro-interactions** — Press effects, hover lifts, staggered grid animations
- **Floating Particles** — 12-particle ambient background with glow
- **Noise Texture Overlays** — Subtle grain for depth
- **Custom Scrollbars** — Styled for the dark theme

---

## License

MIT

---

Built with React + Ionic
