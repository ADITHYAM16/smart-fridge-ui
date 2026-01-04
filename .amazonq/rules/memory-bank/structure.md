# Project Structure and Architecture

## Directory Organization

### Root Level
```
fridge-friend-main/
├── public/                 # Static assets and public files
├── src/                   # Source code directory
├── .amazonq/              # Amazon Q configuration and rules
├── package.json           # Project dependencies and scripts
├── vite.config.ts         # Vite build configuration
├── tailwind.config.ts     # Tailwind CSS configuration
└── tsconfig.json          # TypeScript configuration
```

### Source Code Structure (`src/`)
```
src/
├── components/            # React components
│   ├── dashboard/         # Dashboard-specific components
│   ├── ui/               # Reusable UI components (shadcn/ui)
│   └── NavLink.tsx       # Navigation component
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries and helpers
├── pages/                # Page components for routing
├── App.tsx               # Main application component
├── main.tsx              # Application entry point
└── index.css             # Global styles
```

## Core Components and Relationships

### Dashboard Components (`src/components/dashboard/`)
- **DashboardHeader**: Main header with branding and navigation
- **TemperatureGauge**: Individual temperature zone monitoring widgets
- **FoodInventory**: Complete food inventory management interface
- **ExpiryAlerts**: Expiration date notifications and warnings
- **ConsumptionStats**: Analytics and consumption pattern visualization
- **ShoppingReminder**: Shopping list and reminder functionality
- **ImageScanner**: Camera-based food item scanning and recognition

### UI Components (`src/components/ui/`)
Comprehensive shadcn/ui component library including:
- Form controls (Button, Input, Select, Checkbox, etc.)
- Layout components (Card, Dialog, Sheet, Sidebar, etc.)
- Data display (Table, Chart, Badge, Avatar, etc.)
- Navigation (Breadcrumb, Navigation Menu, Tabs, etc.)
- Feedback (Toast, Alert, Progress, etc.)

### Application Architecture

#### Main Application Flow
1. **App.tsx**: Root component with providers and routing setup
2. **Index.tsx**: Main dashboard page orchestrating all components
3. **Component Hierarchy**: Modular dashboard sections with specialized functionality

#### State Management
- React Query for server state and caching
- Local component state for UI interactions
- Toast notifications for user feedback

#### Styling Architecture
- Tailwind CSS for utility-first styling
- CSS custom properties for theming
- Component-scoped styles with CSS modules approach
- Responsive design with mobile-first approach

#### Routing Structure
- React Router for client-side navigation
- Single-page application with route-based code splitting
- Catch-all route for 404 handling

## Architectural Patterns

### Component Design Patterns
- **Composition over Inheritance**: Components built through composition
- **Container/Presentational**: Separation of logic and presentation
- **Custom Hooks**: Reusable logic extraction into custom hooks
- **Provider Pattern**: Context providers for global state

### Code Organization Patterns
- **Feature-based Structure**: Components organized by feature/domain
- **Barrel Exports**: Centralized exports from component directories
- **Absolute Imports**: Path mapping for clean import statements
- **Type Safety**: Full TypeScript integration with strict typing

### UI/UX Patterns
- **Design System**: Consistent component library with shadcn/ui
- **Responsive Design**: Mobile-first responsive layouts
- **Accessibility**: ARIA compliance and keyboard navigation
- **Progressive Enhancement**: Core functionality with enhanced features