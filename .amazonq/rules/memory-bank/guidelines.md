# Development Guidelines and Standards

## Code Quality Standards

### TypeScript Usage
- **Strict Type Safety**: All components use explicit TypeScript interfaces and types
- **Interface Definitions**: Complex data structures defined with clear interfaces (e.g., `FoodItem`, `SidebarContext`)
- **Generic Type Parameters**: Proper use of React generics for component props and refs
- **Type Inference**: Leverage TypeScript's type inference while maintaining explicit types for public APIs

### Import Organization
- **Absolute Imports**: Use `@/` path mapping for clean imports from src directory
- **Import Grouping**: External libraries first, then internal components, then utilities
- **Named Exports**: Prefer named exports over default exports for better tree-shaking
- **Barrel Exports**: Use index files to create clean import paths

### Component Architecture Patterns

#### React Component Structure
- **forwardRef Pattern**: All UI components use `React.forwardRef` for proper ref forwarding
- **Display Names**: Every component has explicit `displayName` for debugging
- **Props Interface**: Dedicated interfaces for component props extending HTML element props
- **Composition Pattern**: Components built through composition rather than inheritance

#### State Management Patterns
- **Local State**: Use `useState` for component-specific state
- **Derived State**: Calculate derived values in render rather than storing in state
- **State Updates**: Use functional updates for state that depends on previous state
- **Effect Dependencies**: Proper dependency arrays in `useEffect` hooks

### Styling and CSS Standards

#### Tailwind CSS Usage
- **Utility-First**: Primary styling through Tailwind utility classes
- **Custom CSS Properties**: Use CSS custom properties for dynamic values (e.g., `--sidebar-width`)
- **Responsive Design**: Mobile-first responsive classes (`sm:`, `md:`, `lg:`)
- **Conditional Classes**: Use `cn()` utility for conditional class application

#### Component Styling Patterns
- **Glass Effect**: Consistent `glass-card` class for card components
- **Animation Delays**: Staggered animations using inline `animationDelay` styles
- **Status Classes**: Semantic status classes (`status-expired`, `status-warning`, `status-fresh`)
- **Hover States**: Consistent hover effects with transition classes

### Data Handling Patterns

#### Mock Data Structure
- **Realistic Data**: Mock data that closely resembles production data structure
- **Date Handling**: Proper Date object usage for expiry calculations
- **ID Generation**: Consistent ID generation patterns (`inv_${Date.now()}`)
- **Data Transformation**: Pure functions for data calculations and transformations

#### State Updates
- **Immutable Updates**: Use spread operator and array methods for state updates
- **Optimistic Updates**: Update UI immediately, handle errors separately
- **Data Synchronization**: Keep related state in sync through proper state management

## Semantic Patterns and Best Practices

### Component Communication
- **Props Down, Events Up**: Data flows down through props, events bubble up
- **Custom Hooks**: Extract reusable logic into custom hooks (e.g., `useSidebar`)
- **Context Pattern**: Use React Context for deeply nested component communication
- **Event Handling**: Proper event handling with preventDefault and stopPropagation

### Accessibility Standards
- **ARIA Labels**: Proper ARIA labels for screen readers (`aria-label`, `sr-only`)
- **Keyboard Navigation**: Support for keyboard navigation and shortcuts
- **Focus Management**: Proper focus management in modals and interactive elements
- **Semantic HTML**: Use semantic HTML elements where appropriate

### Performance Optimization
- **Memoization**: Use `React.useMemo` and `React.useCallback` for expensive calculations
- **Lazy Loading**: Component lazy loading for code splitting
- **Event Listener Cleanup**: Proper cleanup of event listeners in useEffect
- **Conditional Rendering**: Efficient conditional rendering patterns

### Error Handling and Validation
- **Defensive Programming**: Check for null/undefined values before operations
- **Error Boundaries**: Implement error boundaries for graceful error handling
- **Input Validation**: Validate user inputs at component level
- **Fallback UI**: Provide fallback UI for loading and error states

## Internal API Usage Patterns

### shadcn/ui Component Usage
```typescript
// Standard component import and usage
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

// Variant props pattern
<Button variant="outline" size="sm" className="custom-class">
  Action
</Button>
```

### Custom Hook Patterns
```typescript
// Context-based custom hook
const useSidebar = () => {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
};
```

### Event Handler Patterns
```typescript
// Proper event handling with optional chaining
onClick={(event) => {
  onClick?.(event);
  customHandler();
}}
```

## Frequently Used Code Idioms

### Conditional Rendering
```typescript
{condition && <Component />}
{items.length > 0 ? <ItemList /> : <EmptyState />}
```

### Array Operations
```typescript
// Filter and map patterns
const filteredItems = items.filter(item => condition);
const transformedItems = items.map(item => ({ ...item, newProp: value }));
```

### State Update Patterns
```typescript
// Functional state updates
setItems(prev => [...prev, newItem]);
setItems(prev => prev.filter(item => item.id !== targetId));
```

### CSS Class Composition
```typescript
// Using cn utility for conditional classes
className={cn(
  "base-classes",
  condition && "conditional-class",
  variant === "primary" && "primary-variant",
  className
)}
```

## Popular Annotations and Comments

### Component Documentation
```typescript
/**
 * FoodInventory component for managing refrigerator food items
 * Supports search, filtering, and CRUD operations
 */
```

### TODO Comments
```typescript
// TODO: Set the document title to the name of your application
// TODO: Update og:title to match your application name
```

### Type Annotations
```typescript
// Explicit type annotations for complex objects
interface FoodItem {
  id: string;
  name: string;
  quantity: number;
  // ... other properties
}
```

### Animation Delays
```typescript
// Staggered animation delays for list items
style={{ animationDelay: `${index * 0.05}s` }}
```

This codebase demonstrates modern React development practices with TypeScript, emphasizing type safety, component composition, and maintainable code structure.