# BrandProvider Context System

The BrandProvider context system manages brand kit selection and state across the application. It provides a centralized way to handle brand data loading, selection, and validation.

## Features

- **Centralized Brand Management**: Single source of truth for selected brand and available brands
- **Automatic Loading**: Optionally auto-load available brands on mount
- **Initial Selection**: Support for pre-selecting a brand on initialization
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Built-in loading state management
- **Validation**: Brand selection validation utilities
- **Type Safety**: Full TypeScript support with proper type definitions

## Basic Usage

### 1. Wrap your app with BrandProvider

```tsx
import { BrandProvider } from "@/contexts";

function App() {
  return (
    <BrandProvider autoLoadBrands={true}>
      <YourAppComponents />
    </BrandProvider>
  );
}
```

### 2. Use the brand context in components

```tsx
import { useBrand, useSelectedBrand } from "@/contexts";

function MyComponent() {
  const { state, selectBrand, clearSelection } = useBrand();
  const selectedBrand = useSelectedBrand();

  return (
    <div>
      {selectedBrand ? (
        <p>Selected: {selectedBrand.displayName}</p>
      ) : (
        <p>No brand selected</p>
      )}

      <button onClick={() => selectBrand("brand-id")}>Select Brand</button>
    </div>
  );
}
```

## API Reference

### BrandProvider Props

```tsx
interface BrandProviderProps {
  children: ReactNode;
  initialBrandId?: string; // Optional initial brand to select
  autoLoadBrands?: boolean; // Whether to auto-load brands on mount (default: true)
}
```

### BrandContextState

```tsx
interface BrandContextState {
  selectedBrand: BrandKit | null; // Currently selected brand
  availableBrands: BrandKit[]; // All available brands
  isLoading: boolean; // Loading state
  error: string | null; // Error message if any
}
```

### BrandContextType Methods

```tsx
interface BrandContextType {
  state: BrandContextState;
  selectBrand: (brandId: string) => Promise<void>; // Select a brand by ID
  clearSelection: () => void; // Clear current selection
  refreshBrands: () => Promise<void>; // Reload available brands
  isValidSelection: () => boolean; // Check if selection is valid
}
```

## Custom Hooks

### useBrand()

Main hook that provides access to the full brand context.

```tsx
const { state, selectBrand, clearSelection, refreshBrands, isValidSelection } =
  useBrand();
```

### useSelectedBrand()

Convenience hook that returns only the selected brand.

```tsx
const selectedBrand = useSelectedBrand(); // BrandKit | null
```

### useAvailableBrands()

Convenience hook that returns only the available brands.

```tsx
const availableBrands = useAvailableBrands(); // BrandKit[]
```

### useBrandSelectionRequired()

Convenience hook that checks if brand selection is required.

```tsx
const isRequired = useBrandSelectionRequired(); // boolean
```

## Usage Examples

### Basic Brand Selection

```tsx
function BrandSelector() {
  const { state, selectBrand } = useBrand();

  return (
    <div>
      {state.availableBrands.map((brand) => (
        <button
          key={brand.id}
          onClick={() => selectBrand(brand.id)}
          className={selectedBrand?.id === brand.id ? "selected" : ""}
        >
          {brand.displayName}
        </button>
      ))}
    </div>
  );
}
```

### With Loading and Error States

```tsx
function BrandManager() {
  const { state, refreshBrands } = useBrand();

  if (state.isLoading) {
    return <div>Loading brands...</div>;
  }

  if (state.error) {
    return (
      <div>
        <p>Error: {state.error}</p>
        <button onClick={refreshBrands}>Retry</button>
      </div>
    );
  }

  return (
    <div>
      <p>Found {state.availableBrands.length} brands</p>
      {/* Brand selection UI */}
    </div>
  );
}
```

### Conditional Rendering Based on Selection

```tsx
function SlideCreator() {
  const { isValidSelection } = useBrand();
  const selectedBrand = useSelectedBrand();

  if (!isValidSelection()) {
    return <BrandSelectionRequired />;
  }

  return (
    <div>
      <h1>Creating slides with {selectedBrand.displayName}</h1>
      {/* Slide creation UI */}
    </div>
  );
}
```

### Pre-selecting a Brand

```tsx
function AppWithPreselection() {
  return (
    <BrandProvider autoLoadBrands={true} initialBrandId="corporate-blue">
      <SlideGenerator />
    </BrandProvider>
  );
}
```

## Error Handling

The BrandProvider handles various error scenarios:

- **Network errors** when loading brands
- **Invalid brand IDs** when selecting non-existent brands
- **Validation errors** for malformed brand data
- **File system errors** when accessing brand files

Errors are stored in `state.error` and can be displayed to users or handled programmatically.

## Best Practices

1. **Always wrap your app** with BrandProvider at the root level
2. **Use convenience hooks** like `useSelectedBrand()` when you only need specific data
3. **Handle loading states** to provide good user experience
4. **Display error messages** to help users understand what went wrong
5. **Validate selection** before proceeding with brand-dependent operations
6. **Clear selection** when appropriate (e.g., when switching contexts)

## Integration with Requirements

This implementation satisfies the following requirements:

- **Requirement 2.3**: Brand selection logic and state management
- **Requirement 2.4**: Selected brand available through BrandProvider context
- **Requirement 6.5**: BrandProvider context supplies brand data to slide renderers

## Testing

The BrandProvider includes comprehensive unit tests covering:

- Initial state and auto-loading
- Brand selection and clearing
- Error handling scenarios
- Loading states
- Custom hooks functionality
- Context provider behavior

Run tests with:

```bash
npm test -- --run src/contexts/__tests__/BrandContext.test.tsx
```
