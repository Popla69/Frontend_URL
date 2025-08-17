# PhishGuard 🛡️

An advanced AI-powered phishing URL detection system with a modern cybersecurity-themed interface. PhishGuard provides real-time analysis of URLs to identify potential phishing threats through single URL checks, batch processing, and file upload capabilities.

![PhishGuard Interface](https://img.shields.io/badge/Interface-Cybersecurity_Theme-purple?style=for-the-badge)
![Tech Stack](https://img.shields.io/badge/Stack-React_+_Express-blue?style=for-the-badge)
![Database](https://img.shields.io/badge/Database-PostgreSQL-green?style=for-the-badge)

## ✨ Features

- **Single URL Analysis** - Real-time detection of individual URLs with detailed threat reports
- **Batch Processing** - Analyze multiple URLs simultaneously with comprehensive results
- **File Upload Analysis** - Process CSV/TXT files containing multiple URLs for bulk analysis
- **Dark Cybersecurity Theme** - Modern glass morphism interface with animated backgrounds
- **Collapsible Navigation** - Responsive header that adapts to scrolling behavior
- **Real-time Statistics** - Live threat detection metrics and accuracy reporting

## 🚀 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Wouter** for lightweight client-side routing
- **Tailwind CSS** with custom cybersecurity theme
- **Radix UI** primitives with shadcn/ui components
- **TanStack Query** for server state management
- **React Hook Form** with Zod validation

### Backend
- **Node.js** with Express.js framework
- **TypeScript** with ES modules
- **Drizzle ORM** for type-safe database operations
- **PostgreSQL** with Neon serverless database
- **Multer** for file upload handling
- **Express Sessions** for user authentication

### Development Tools
- **Replit** development environment
- **Hot Module Replacement** for rapid development
- **LSP diagnostics** for code quality
- **Automated workflows** for server management

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/phishguard.git
   cd phishguard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create .env file with your database connection
   DATABASE_URL="your_postgresql_connection_string"
   ```

4. **Run database migrations**
   ```bash
   npm run db:migrate
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5000`

## 🎨 Design Features

- **Glass Morphism Effects** - Translucent containers with backdrop blur
- **Animated Backgrounds** - Floating URL patterns and cybersecurity elements
- **Responsive Design** - Optimized for desktop and mobile devices
- **Dark Theme** - Purple and blue color scheme with high contrast
- **Smooth Transitions** - Fluid animations and state changes

## 📊 URL Analysis Engine

PhishGuard uses advanced pattern recognition to detect phishing attempts:

- **Confidence Scoring** - Percentage-based threat assessment
- **Threat Classification** - Safe, Suspicious, Phishing, Critical levels
- **Domain Analysis** - Age simulation and reputation checking
- **Pattern Detection** - Regular expression-based URL validation
- **Real-time Processing** - Instant results for immediate threat response

## 🔧 API Endpoints

### URL Analysis
- `POST /api/analyze` - Analyze a single URL
- `POST /api/batch` - Process multiple URLs
- `POST /api/upload` - Handle file uploads for bulk analysis

### Statistics
- `GET /api/stats` - Retrieve detection statistics and metrics

## 📁 Project Structure

```
phishguard/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route-specific pages
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utility functions
├── server/                 # Express backend
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API route definitions
│   └── storage.ts         # Database interface
├── shared/                 # Shared TypeScript schemas
└── migrations/            # Database migration files
```

## 🎯 Usage

### Single URL Check
1. Navigate to the "Single Check" page
2. Enter a URL in the input field
3. Click "Analyze URL" to get instant results
4. View detailed threat assessment and recommendations

### Batch Analysis
1. Go to "Batch Check" page
2. Enter multiple URLs (one per line)
3. Process all URLs simultaneously
4. Export results or review individual assessments

### File Upload
1. Access "File Analysis" page
2. Upload CSV or TXT files containing URLs
3. Monitor processing progress
4. Download comprehensive analysis reports

## 🔐 Security Features

- **Session Management** - Secure user authentication with PostgreSQL sessions
- **Input Validation** - Comprehensive Zod schema validation
- **File Size Limits** - 10MB upload restrictions for security
- **Error Handling** - Centralized error management with structured responses

## 📈 Performance

- **Caching** - Automatic query caching with TanStack Query
- **Code Splitting** - Optimized bundle sizes with Vite
- **Database Optimization** - Efficient queries with Drizzle ORM
- **Hot Reloading** - Fast development cycle with HMR

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with modern web technologies for optimal performance
- Inspired by cybersecurity industry best practices
- Designed with user experience and accessibility in mind

---

**PhishGuard** - Protecting users from phishing threats with advanced AI detection technology.