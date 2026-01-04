# Technology Stack and Development Setup

## Programming Languages and Frameworks

### Core Technologies
- **TypeScript**: Primary language with strict type checking
- **React 18.3.1**: Frontend framework with modern hooks and concurrent features
- **Vite 7.3.0**: Build tool and development server for fast development

### UI and Styling
- **Tailwind CSS 3.4.17**: Utility-first CSS framework
- **shadcn/ui**: Modern React component library built on Radix UI
- **Radix UI**: Headless UI primitives for accessibility and customization
- **Lucide React**: Icon library for consistent iconography

## Build System and Development Tools

### Build Configuration
- **Vite**: Fast build tool with HMR (Hot Module Replacement)
- **SWC**: Fast TypeScript/JavaScript compiler via @vitejs/plugin-react-swc
- **PostCSS**: CSS processing with Autoprefixer
- **ESLint**: Code linting with React-specific rules

### Development Scripts
```bash
npm run dev        # Start development server
npm run build      # Production build
npm run build:dev  # Development build
npm run lint       # Run ESLint
npm run preview    # Preview production build
```

### TypeScript Configuration
- **Strict Mode**: Enabled for maximum type safety
- **Path Mapping**: Absolute imports with @ alias for src directory
- **Multiple Config Files**: Separate configs for app and Node.js environments

## Key Dependencies

### State Management and Data Fetching
- **@tanstack/react-query 5.83.0**: Server state management and caching
- **React Hook Form 7.61.1**: Form state management with validation
- **Zod 3.25.76**: Schema validation and type inference

### Routing and Navigation
- **React Router DOM 6.30.1**: Client-side routing
- **Next Themes 0.3.0**: Theme management system

### UI Component Libraries
- **Radix UI Components**: Complete set of accessible UI primitives
- **Recharts 2.15.4**: Chart and data visualization library
- **Embla Carousel**: Carousel/slider component
- **React Resizable Panels**: Resizable layout panels

### Utility Libraries
- **Class Variance Authority**: Component variant management
- **clsx & tailwind-merge**: Conditional CSS class utilities
- **date-fns 3.6.0**: Date manipulation and formatting
- **cmdk**: Command palette component

### Development Dependencies
- **TypeScript 5.8.3**: Type checking and compilation
- **ESLint 9.32.0**: Code linting and formatting
- **@types packages**: Type definitions for libraries
- **Lovable Tagger**: Development tooling integration

## Development Environment Setup

### Prerequisites
- Node.js (recommended: latest LTS version)
- npm or compatible package manager

### Installation and Setup
```bash
# Clone repository
git clone <repository-url>
cd fridge-friend-main

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Configuration
- **Vite Environment**: Modern development server with instant HMR
- **TypeScript**: Strict type checking enabled
- **ESLint**: Configured for React and TypeScript best practices
- **Tailwind CSS**: JIT compilation for optimal performance

### Build and Deployment
- **Production Build**: Optimized bundle with code splitting
- **Static Assets**: Served from public directory
- **Modern Browser Support**: ES2020+ target for optimal performance

## Architecture Decisions

### Why Vite over Create React App
- Faster development server startup
- Native ES modules support
- Better build performance
- Modern tooling ecosystem

### Why shadcn/ui over Material-UI
- Better customization capabilities
- Smaller bundle size
- Modern design system approach
- Built on accessible Radix UI primitives

### Why React Query over Redux
- Simplified server state management
- Built-in caching and synchronization
- Better developer experience for API interactions
- Reduced boilerplate code