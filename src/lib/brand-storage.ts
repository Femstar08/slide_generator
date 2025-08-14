import { BrandKit } from "@/types/brand";
import { validateBrandKit, isBrandKit } from "./brand-validation";

// Client-side brand storage using API endpoints

/**
 * Load all available brand kits from the API
 */
export async function loadBrandKits(): Promise<BrandKit[]> {
  try {
    const response = await fetch("/api/brands");
    if (!response.ok) {
      throw new Error("Failed to load brand kits");
    }
    const data = await response.json();
    return Array.isArray(data) ? data.filter(isBrandKit) : [];
  } catch (error) {
    console.error("Error loading brand kits:", error);
    return [];
  }
}

/**
 * Load a specific brand kit by ID
 */
export async function loadBrandKit(id: string): Promise<BrandKit | null> {
  try {
    const response = await fetch(`/api/brands/${id}`);
    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Failed to load brand kit: ${id}`);
    }
    const data = await response.json();
    return isBrandKit(data) ? data : null;
  } catch (error) {
    console.error(`Error loading brand kit ${id}:`, error);
    return null;
  }
}

/**
 * Save a brand kit via API
 */
export async function saveBrandKit(
  brandKit: BrandKit,
): Promise<{ success: boolean; errors?: string[] }> {
  try {
    // Validate the brand kit before saving
    const validation = validateBrandKit(brandKit);
    if (!validation.isValid) {
      return {
        success: false,
        errors: validation.errors.map((err) => `${err.field}: ${err.message}`),
      };
    }

    const response = await fetch("/api/brands", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(brandKit),
    });

    if (!response.ok) {
      const errorData = await response
        .json()
        .catch(() => ({ error: "Unknown error" }));
      return {
        success: false,
        errors: [errorData.error || "Failed to save brand kit"],
      };
    }

    return { success: true };
  } catch (error) {
    console.error("Error saving brand kit:", error);
    return {
      success: false,
      errors: [
        error instanceof Error ? error.message : "Unknown error occurred",
      ],
    };
  }
}

/**
 * Delete a brand kit via API
 */
export async function deleteBrandKit(
  id: string,
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`/api/brands/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      const errorData = await response
        .json()
        .catch(() => ({ error: "Unknown error" }));
      return {
        success: false,
        error: errorData.error || "Failed to delete brand kit",
      };
    }

    return { success: true };
  } catch (error) {
    console.error(`Error deleting brand kit ${id}:`, error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

/**
 * Check if a brand kit exists
 */
export async function brandKitExists(id: string): Promise<boolean> {
  const brandKit = await loadBrandKit(id);
  return brandKit !== null;
}

/**
 * Create a sample brand kit for testing
 */
export async function createSampleBrandKit(): Promise<BrandKit> {
  const sampleBrandKit: BrandKit = {
    id: "sample-corporate",
    displayName: "Sample Corporate Brand",
    fonts: {
      heading: "system-ui, -apple-system, sans-serif",
      body: "system-ui, -apple-system, sans-serif",
      mono: "ui-monospace, monospace",
    },
    colors: {
      primary: "#2563eb",
      secondary: "#64748b",
      accent: "#10b981",
      background: "#ffffff",
      muted: "#f8fafc",
    },
    logos: {
      dark: "/brands/sample-corporate/logo-dark.svg",
      light: "/brands/sample-corporate/logo-light.svg",
    },
    spacing: {
      small: 8,
      medium: 16,
      large: 24,
    },
    chartSeriesPalette: ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"],
  };

  return sampleBrandKit;
}

// Re-export validation functions for convenience
export { validateBrandKit, isBrandKit } from "./brand-validation";
