# Engineering Equivalency Exam Platform

A comprehensive bilingual (Arabic/English) web platform for students preparing for engineering equivalency exams. The platform provides diagnostic exams, AI-powered analysis, and personalized study recommendations.

## 🚀 Features

### Core Features
- **🌍 Bilingual Support**: Fully functional in both Arabic and English with proper RTL support
- **🎨 Dark/Light Mode**: Theme switching with persistent storage
- **📱 Responsive Design**: Mobile-first approach that works on all devices
- **🔐 Authentication**: Secure login/register system with form validation

### Exam System
- **📝 Comprehensive Exams**: Multi-subject diagnostic exams covering all engineering topics
- **⏱️ Timer System**: Time-limited exams with automatic progress saving
- **📊 Question Management**: Multiple choice questions with explanations
- **🏷️ Subject Categorization**: Questions organized by engineering subjects

### AI Analysis (Mock Implementation)
- **🧠 Performance Analysis**: Detailed breakdown of strengths and weaknesses
- **📈 Subject-wise Scoring**: Individual performance metrics for each subject
- **💡 Personalized Recommendations**: Study material suggestions based on weak areas
- **📋 Progress Tracking**: Historical exam data and improvement metrics

### Study Resources
- **📚 Material Library**: Categorized study resources (videos, articles, documents)
- **🔍 Search & Filter**: Easy resource discovery by subject and difficulty
- **⭐ Favorites System**: Save important resources for quick access
- **🎯 Difficulty Levels**: Content organized by beginner, intermediate, and advanced levels

## 🛠️ Technology Stack

### Frontend
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React i18next**: Internationalization library
- **Zustand**: Lightweight state management
- **Lucide React**: Beautiful icons
- **Recharts**: Chart library for data visualization

### Development Tools
- **ESLint**: Code linting
- **PostCSS**: CSS processing
- **TypeScript**: Static type checking

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   ├── exam/              # Exam pages (to be implemented)
│   ├── results/           # Results pages (to be implemented)
│   ├── resources/         # Resources pages (to be implemented)
│   ├── profile/           # Profile pages (to be implemented)
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components
│   ├── exam/             # Exam-specific components (to be implemented)
│   ├── auth/             # Auth components
│   └── charts/           # Chart components (to be implemented)
├── stores/               # Zustand stores
│   ├── useAppStore.ts    # App-wide state (theme, language)
│   ├── useAuthStore.ts   # Authentication state
│   └── useExamStore.ts   # Exam state management
├── lib/                  # Utility libraries
│   ├── i18n.ts          # Internationalization setup
│   └── utils.ts         # Utility functions
├── types/               # TypeScript type definitions
├── hooks/               # Custom React hooks (to be implemented)
├── constants/           # App constants (to be implemented)
├── utils/               # Utility functions (to be implemented)
└── locales/             # Translation files
    ├── en/              # English translations
    └── ar/              # Arabic translations
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd engineering-exam-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎯 Current Implementation Status

### ✅ Completed Features
- [x] Project setup with Next.js and TypeScript
- [x] Bilingual support (Arabic/English) with i18next
- [x] Dark/light mode with persistence
- [x] Responsive layout and navigation
- [x] Authentication system (login/register)
- [x] State management with Zustand
- [x] Base UI components (Button, Input, Card)
- [x] Form validation and error handling
- [x] Mock data structure for exams and questions

### 🚧 To Be Implemented
- [ ] Complete exam interface and question navigation
- [ ] AI analysis page with charts and visualizations
- [ ] Resources page with search and filtering
- [ ] User profile and exam history
- [ ] Real backend integration
- [ ] Advanced analytics and progress tracking

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Add your environment variables here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Internationalization
The app supports English and Arabic languages. Translation files are located in:
- `src/locales/en/common.json` - English translations
- `src/locales/ar/common.json` - Arabic translations

### Theme Configuration
Theme colors and styling can be customized in:
- `src/app/globals.css` - CSS variables and global styles
- `tailwind.config.ts` - Tailwind theme customization

## 🎨 Design System

### Colors
- **Primary**: Blue tones for main actions and branding
- **Secondary**: Gray tones for secondary content
- **Success**: Green for positive feedback
- **Warning**: Orange/yellow for warnings
- **Danger**: Red for errors and destructive actions

### Typography
- **English**: Inter font family
- **Arabic**: Noto Sans Arabic font family
- Responsive font sizing with mobile-first approach

### Components
All UI components follow a consistent design system with:
- Proper focus states and accessibility
- RTL support for Arabic interface
- Loading states and error handling
- Mobile-responsive design

## 🔮 Future Enhancements

### Technical Improvements
- Real backend API integration (.NET or Firebase)
- Advanced AI integration (OpenAI or similar)
- Performance optimization and caching
- Progressive Web App (PWA) features
- Enhanced accessibility features

### Feature Additions
- Video integration for study materials
- Discussion forums and community features
- Advanced analytics and reporting
- Mobile app development
- Integration with learning management systems

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is proprietary software. All rights reserved.

## 🙋‍♂️ Demo Credentials

For testing the authentication system:
- **Email**: test@example.com
- **Password**: password

## 📞 Support

For support and questions, please contact the development team.

---

**Note**: This platform is designed specifically for engineering students preparing for equivalency exams, with a focus on Arabic-speaking students while maintaining full English support for international users.
