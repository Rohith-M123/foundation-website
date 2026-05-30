<div align="center">
  <h1>🌉 HopeBridge Foundation</h1>
  <p><strong>A digital sanctuary for orphaned children's hope, education, and growth</strong></p>
  <p>
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#deployment">Deployment</a> •
    <a href="#contributing">Contributing</a>
  </p>
</div>

---

## 📖 About HopeBridge Foundation

HopeBridge Foundation is a modern NGO dedicated to transforming the lives of orphaned and vulnerable children through comprehensive care and empowerment. Our digital platform showcases our mission, programs, and impact while enabling global community engagement.

**Founded:** 2018  
**Mission:** Salvage, support, and raise orphaned children in secure environments with dignity, education, healthcare, and life skills.  
**Vision:** A world where every orphaned child breaks free from the cycle of neglect and realizes their grandest aspirations.

---

## ✨ Features

- **Responsive Design** – Mobile-first, fully optimized for all devices
- **Interactive Sections** – Hero, Mission/Vision, Programs, Impact Stats, Success Stories, Gallery, Events, Volunteering, Donations
- **Inspirational Content** – Real stories, impactful statistics, and testimonials
- **AI-Powered Interactions** – Google Gemini API integration for enhanced user engagement
- **Smooth Navigation** – Elegant scroll animations and IntersectionObserver tracking
- **Donation Integration** – Secure donation options and volunteer signup
- **Contact Forms** – Direct communication channels with the foundation
- **Event Management** – Upcoming events and activity showcases

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Frontend Framework** | React 19.0.1 with TypeScript |
| **Build Tool** | Vite 6.2.3 |
| **Styling** | Tailwind CSS 4.1.14 |
| **Icons** | Lucide React 0.546.0 |
| **Animations** | Motion 12.23.24 |
| **AI Integration** | Google GenAI (@google/genai 2.4.0) |
| **Backend** | Express.js 4.21.2 |
| **Environment** | Node.js with dotenv |
| **Language** | TypeScript 5.8.2 |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** package manager
- **Gemini API Key** (from [Google AI Studio](https://ai.google.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/hopebridge-foundation.git
   cd hopebridge-foundation
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create a .env.local file in the root directory
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add:
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:3000`

---

## 📦 Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Clean build artifacts
npm run clean

# Type check without emitting
npm run lint
```

---

## 📂 Project Structure

```
hopebridge-foundation/
├── src/
│   ├── components/              # React components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── AboutSection.tsx
│   │   ├── MissionVision.tsx
│   │   ├── ProgramsSection.tsx
│   │   ├── ImpactBlock.tsx
│   │   ├── SuccessStories.tsx
│   │   ├── InspirationalQuotes.tsx
│   │   ├── GallerySection.tsx
│   │   ├── EventSection.tsx
│   │   ├── VolunteerSection.tsx
│   │   ├── DonationSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # Entry point
│   ├── data.ts                  # Content data
│   ├── types.ts                 # TypeScript interfaces
│   ├── index.css                # Global styles
│   └── metadata.json            # App metadata
├── public/                      # Static assets
├── index.html                   # HTML template
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── package.json                 # Dependencies
└── README.md                    # This file
```

---

## 🎨 Key Components Overview

| Component | Purpose |
|-----------|---------|
| **Navbar** | Navigation and section anchors |
| **Hero** | Eye-catching intro banner |
| **AboutSection** | Foundation story and background |
| **MissionVision** | Mission, vision, and core values |
| **ProgramsSection** | Showcase of all programs |
| **ImpactBlock** | Statistics and key metrics |
| **SuccessStories** | Real stories of children helped |
| **InspirationalQuotes** | Motivational messages |
| **GallerySection** | Photo gallery of activities |
| **EventSection** | Upcoming events |
| **VolunteerSection** | Volunteer opportunities |
| **DonationSection** | Donation options |
| **ContactSection** | Contact form and information |
| **Footer** | Links and copyright |

---

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard:
   - `VITE_GEMINI_API_KEY`: Your Gemini API key
4. Deploy with one click

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Deploy the 'dist' folder to Netlify
```

### Docker

```bash
# Create a Dockerfile (example provided on request)
docker build -t hopebridge-foundation .
docker run -p 3000:3000 hopebridge-foundation
```

---

## 🔐 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Gemini API Configuration
VITE_GEMINI_API_KEY=sk_test_...your_key_here

# Optional: Backend API Configuration
VITE_API_URL=http://localhost:3001
```

**Note:** Never commit `.env.local` to version control. Add it to `.gitignore`.

---

## 🧪 Development Tips

- **Component Development:** Use Vite's HMR for instant feedback
- **Type Safety:** TypeScript catches errors during development
- **Styling:** Tailwind CSS classes with utility-first approach
- **Smooth Scrolling:** IntersectionObserver tracks active sections

---

## 🤝 Contributing

We welcome contributions! Here's how:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Commit with clear messages**
   ```bash
   git commit -m 'Add amazing feature'
   ```
5. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request**

### Contribution Guidelines

- Follow existing code style and component structure
- Use TypeScript for all components
- Test on mobile and desktop viewports
- Update documentation as needed
- Keep commits atomic and well-described

---

## 📋 Code Standards

- **Formatting:** Consistent with Prettier
- **Linting:** TypeScript strict mode enabled
- **Component Pattern:** Functional components with hooks
- **CSS:** Tailwind utility classes
- **Testing:** Unit and integration tests welcome

---

## 🐛 Known Issues & Roadmap

### Current Focus
- ✅ Core website functionality
- ✅ Responsive design
- 🔄 AI-powered content suggestions (in progress)
- 📋 Admin dashboard for content management
- 📱 Mobile app version

---

## 📄 License

This project is licensed under the **Apache 2.0 License** - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- **Google GenAI** for AI integration capabilities
- **React & Vite** communities for excellent tools
- **Tailwind CSS** for streamlined styling
- **All contributors** and supporters of HopeBridge Foundation

---

## 📞 Contact & Support

- **Website:** [hopebridge-foundation.org](https://hopebridge-foundation.org)
- **Email:** info@hopebridge-foundation.org
- **GitHub Issues:** [Report bugs or request features](https://github.com/yourusername/hopebridge-foundation/issues)
- **Donate:** Help us transform lives at [donations page](https://hopebridge-foundation.org#donate)

---

<div align="center">
  <p><strong>Made with ❤️ for children in need</strong></p>
  <p>© 2024 HopeBridge Foundation. All rights reserved.</p>
</div>
