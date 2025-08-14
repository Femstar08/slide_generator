"use client";

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { BrandKit } from "@/types/brand";
import { loadBrandKits, loadBrandKit } from "@/lib/brand-storage";

// Brand Context State Interface
export interface BrandContextState {
  selectedBrand: BrandKit | null;
  availableBrands: BrandKit[];
  isLoading: boolean;
  error: string | null;
}

// Brand Context Actions
export type BrandAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "SET_AVAILABLE_BRANDS"; payload: BrandKit[] }
  | { type: "SET_SELECTED_BRAND"; payload: BrandKit | null }
  | { type: "SELECT_BRAND_BY_ID"; payload: string }
  | { type: "CLEAR_SELECTION" }
  | { type: "REFRESH_BRANDS" };

// Brand Context Interface
export interface BrandContextType {
  state: BrandContextState;
  selectBrand: (brandId: string) => Promise<void>;
  clearSelection: () => void;
  refreshBrands: () => Promise<void>;
  isValidSelection: () => boolean;
}

// Initial state
const initialState: BrandContextState = {
  selectedBrand: null,
  availableBrands: [],
  isLoading: false,
  error: null,
};

// Brand reducer
function brandReducer(
  state: BrandContextState,
  action: BrandAction,
): BrandContextState {
  switch (action.type) {
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
        error: action.payload ? null : state.error, // Clear error when starting to load
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };

    case "SET_AVAILABLE_BRANDS":
      return {
        ...state,
        availableBrands: action.payload,
        isLoading: false,
        error: null,
      };

    case "SET_SELECTED_BRAND":
      return {
        ...state,
        selectedBrand: action.payload,
        error: null,
      };

    case "CLEAR_SELECTION":
      return {
        ...state,
        selectedBrand: null,
      };

    default:
      return state;
  }
}

// Create the context
const BrandContext = createContext<BrandContextType | undefined>(undefined);

// Brand Provider Props
export interface BrandProviderProps {
  children: ReactNode;
  initialBrandId?: string; // Optional initial brand to select
  autoLoadBrands?: boolean; // Whether to automatically load brands on mount
}

// Brand Provider Component
export function BrandProvider({
  children,
  initialBrandId,
  autoLoadBrands = true,
}: BrandProviderProps) {
  const [state, dispatch] = useReducer(brandReducer, initialState);

  // Load available brands
  const refreshBrands = async (): Promise<void> => {
    try {
      dispatch({ type: "SET_LOADING", payload: true });
      const brands = await loadBrandKits();
      dispatch({ type: "SET_AVAILABLE_BRANDS", payload: brands });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to load brand kits";
      dispatch({ type: "SET_ERROR", payload: errorMessage });
    }
  };

  // Select a brand by ID
  const selectBrand = useCallback(
    async (brandId: string): Promise<void> => {
      try {
        dispatch({ type: "SET_LOADING", payload: true });

        // First check if the brand is already in our available brands
        const existingBrand = state.availableBrands.find(
          (brand) => brand.id === brandId,
        );

        if (existingBrand) {
          dispatch({ type: "SET_SELECTED_BRAND", payload: existingBrand });
          dispatch({ type: "SET_LOADING", payload: false });
          return;
        }

        // If not found in available brands, try to load it directly
        const brand = await loadBrandKit(brandId);

        if (brand) {
          dispatch({ type: "SET_SELECTED_BRAND", payload: brand });

          // Also add it to available brands if it's not already there
          if (!state.availableBrands.some((b) => b.id === brandId)) {
            dispatch({
              type: "SET_AVAILABLE_BRANDS",
              payload: [...state.availableBrands, brand],
            });
          }
        } else {
          throw new Error(`Brand kit with ID "${brandId}" not found`);
        }

        dispatch({ type: "SET_LOADING", payload: false });
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : `Failed to select brand: ${brandId}`;
        dispatch({ type: "SET_ERROR", payload: errorMessage });
      }
    },
    [state.availableBrands],
  );

  // Clear brand selection
  const clearSelection = (): void => {
    dispatch({ type: "CLEAR_SELECTION" });
  };

  // Check if current selection is valid
  const isValidSelection = (): boolean => {
    return state.selectedBrand !== null && !state.isLoading && !state.error;
  };

  // Load brands on mount if autoLoadBrands is true
  useEffect(() => {
    if (autoLoadBrands) {
      refreshBrands();
    }
  }, [autoLoadBrands]);

  // Select initial brand if provided
  useEffect(() => {
    if (
      initialBrandId &&
      state.availableBrands.length > 0 &&
      !state.selectedBrand
    ) {
      selectBrand(initialBrandId);
    }
  }, [
    initialBrandId,
    state.availableBrands.length,
    state.selectedBrand,
    selectBrand,
  ]);

  const contextValue: BrandContextType = {
    state,
    selectBrand,
    clearSelection,
    refreshBrands,
    isValidSelection,
  };

  return (
    <BrandContext.Provider value={contextValue}>
      {children}
    </BrandContext.Provider>
  );
}

// Custom hook to use the Brand context
export function useBrand(): BrandContextType {
  const context = useContext(BrandContext);

  if (context === undefined) {
    throw new Error("useBrand must be used within a BrandProvider");
  }

  return context;
}

// Custom hook to get the selected brand (convenience hook)
export function useSelectedBrand(): BrandKit | null {
  const { state } = useBrand();
  return state.selectedBrand;
}

// Custom hook to get available brands (convenience hook)
export function useAvailableBrands(): BrandKit[] {
  const { state } = useBrand();
  return state.availableBrands;
}

// Custom hook to check if brand selection is required
export function useBrandSelectionRequired(): boolean {
  const { state } = useBrand();
  return state.selectedBrand === null;
}

// Export the context for testing purposes
export { BrandContext };
