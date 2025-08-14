"use client";

import React, { useState, useEffect } from "react";
import { BrandKit } from "@/types/brand";
import {
  validateBrandKit,
  createDefaultBrandKit,
} from "@/lib/brand-validation";
import { saveBrandKit } from "@/lib/brand-storage";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export interface BrandKitFormProps {
  initialBrand?: BrandKit;
  onSave: (brandKit: BrandKit) => void;
  onCancel: () => void;
}

interface FormErrors {
  [key: string]: string;
}

const BrandKitForm: React.FC<BrandKitFormProps> = ({
  initialBrand,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState<BrandKit>(() => {
    return initialBrand || createDefaultBrandKit();
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Reset form when initialBrand changes
  useEffect(() => {
    if (initialBrand) {
      setFormData(initialBrand);
    } else {
      setFormData(createDefaultBrandKit());
    }
    setErrors({});
    setSubmitError(null);
  }, [initialBrand]);

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => {
      const keys = field.split(".");
      if (keys.length === 1) {
        return { ...prev, [field]: value };
      } else if (keys.length === 2) {
        return {
          ...prev,
          [keys[0]]: {
            ...(prev[keys[0] as keyof BrandKit] as Record<string, unknown>),
            [keys[1]]: value,
          },
        };
      }
      return prev;
    });

    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleChartColorsChange = (value: string) => {
    const colors = value
      .split("\n")
      .map((color) => color.trim())
      .filter((color) => color.length > 0);
    setFormData((prev) => ({ ...prev, chartSeriesPalette: colors }));

    if (errors.chartSeriesPalette) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.chartSeriesPalette;
        return newErrors;
      });
    }
  };

  const validateForm = (): boolean => {
    const validation = validateBrandKit(formData);

    if (!validation.isValid) {
      const newErrors: FormErrors = {};
      validation.errors.forEach((error) => {
        newErrors[error.field] = error.message;
      });
      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await saveBrandKit(formData);

      if (result.success) {
        onSave(formData);
      } else {
        setSubmitError(result.errors?.join(", ") || "Failed to save brand kit");
      }
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "An unexpected error occurred",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const isEditing = !!initialBrand;

  return (
    <form onSubmit={handleSubmit} className="space-y-lg">
      {/* Basic Information */}
      <Card variant="glass" padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-md">
          Basic Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <Input
            label="Brand ID"
            value={formData.id}
            onChange={(e) => handleInputChange("id", e.target.value)}
            error={errors.id}
            placeholder="e.g., corporate-blue"
            helperText="Lowercase letters, numbers, and hyphens only"
            disabled={isEditing}
            fullWidth
          />

          <Input
            label="Display Name"
            value={formData.displayName}
            onChange={(e) => handleInputChange("displayName", e.target.value)}
            error={errors.displayName}
            placeholder="e.g., Corporate Blue Theme"
            fullWidth
          />
        </div>
      </Card>

      {/* Typography */}
      <Card variant="glass" padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-md">
          Typography
        </h3>

        <div className="space-y-md">
          <Input
            label="Heading Font"
            value={formData.fonts.heading}
            onChange={(e) => handleInputChange("fonts.heading", e.target.value)}
            error={errors["fonts.heading"]}
            placeholder="e.g., system-ui, -apple-system, sans-serif"
            fullWidth
          />

          <Input
            label="Body Font"
            value={formData.fonts.body}
            onChange={(e) => handleInputChange("fonts.body", e.target.value)}
            error={errors["fonts.body"]}
            placeholder="e.g., system-ui, -apple-system, sans-serif"
            fullWidth
          />

          <Input
            label="Monospace Font"
            value={formData.fonts.mono}
            onChange={(e) => handleInputChange("fonts.mono", e.target.value)}
            error={errors["fonts.mono"]}
            placeholder="e.g., ui-monospace, monospace"
            fullWidth
          />
        </div>
      </Card>

      {/* Colors */}
      <Card variant="glass" padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-md">
          Color Palette
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
          <div>
            <Input
              label="Primary Color"
              type="color"
              value={formData.colors.primary}
              onChange={(e) =>
                handleInputChange("colors.primary", e.target.value)
              }
              error={errors["colors.primary"]}
              fullWidth
            />
            <Input
              value={formData.colors.primary}
              onChange={(e) =>
                handleInputChange("colors.primary", e.target.value)
              }
              placeholder="#3b82f6"
              className="mt-2"
              fullWidth
            />
          </div>

          <div>
            <Input
              label="Secondary Color"
              type="color"
              value={formData.colors.secondary}
              onChange={(e) =>
                handleInputChange("colors.secondary", e.target.value)
              }
              error={errors["colors.secondary"]}
              fullWidth
            />
            <Input
              value={formData.colors.secondary}
              onChange={(e) =>
                handleInputChange("colors.secondary", e.target.value)
              }
              placeholder="#64748b"
              className="mt-2"
              fullWidth
            />
          </div>

          <div>
            <Input
              label="Accent Color"
              type="color"
              value={formData.colors.accent}
              onChange={(e) =>
                handleInputChange("colors.accent", e.target.value)
              }
              error={errors["colors.accent"]}
              fullWidth
            />
            <Input
              value={formData.colors.accent}
              onChange={(e) =>
                handleInputChange("colors.accent", e.target.value)
              }
              placeholder="#10b981"
              className="mt-2"
              fullWidth
            />
          </div>

          <div>
            <Input
              label="Background Color"
              type="color"
              value={formData.colors.background}
              onChange={(e) =>
                handleInputChange("colors.background", e.target.value)
              }
              error={errors["colors.background"]}
              fullWidth
            />
            <Input
              value={formData.colors.background}
              onChange={(e) =>
                handleInputChange("colors.background", e.target.value)
              }
              placeholder="#ffffff"
              className="mt-2"
              fullWidth
            />
          </div>

          <div>
            <Input
              label="Muted Color"
              type="color"
              value={formData.colors.muted}
              onChange={(e) =>
                handleInputChange("colors.muted", e.target.value)
              }
              error={errors["colors.muted"]}
              fullWidth
            />
            <Input
              value={formData.colors.muted}
              onChange={(e) =>
                handleInputChange("colors.muted", e.target.value)
              }
              placeholder="#f8fafc"
              className="mt-2"
              fullWidth
            />
          </div>
        </div>
      </Card>

      {/* Logos */}
      <Card variant="glass" padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-md">
          Logo Paths
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
          <Input
            label="Dark Logo Path"
            value={formData.logos.dark}
            onChange={(e) => handleInputChange("logos.dark", e.target.value)}
            error={errors["logos.dark"]}
            placeholder="/brands/my-brand/logo-dark.svg"
            helperText="Path to dark version of logo"
            fullWidth
          />

          <Input
            label="Light Logo Path"
            value={formData.logos.light}
            onChange={(e) => handleInputChange("logos.light", e.target.value)}
            error={errors["logos.light"]}
            placeholder="/brands/my-brand/logo-light.svg"
            helperText="Path to light version of logo"
            fullWidth
          />
        </div>
      </Card>

      {/* Spacing */}
      <Card variant="glass" padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-md">
          Spacing Values
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          <Input
            label="Small Spacing (px)"
            type="number"
            value={formData.spacing.small}
            onChange={(e) =>
              handleInputChange("spacing.small", parseInt(e.target.value) || 0)
            }
            error={errors["spacing.small"]}
            placeholder="8"
            min="0"
            max="1000"
            fullWidth
          />

          <Input
            label="Medium Spacing (px)"
            type="number"
            value={formData.spacing.medium}
            onChange={(e) =>
              handleInputChange("spacing.medium", parseInt(e.target.value) || 0)
            }
            error={errors["spacing.medium"]}
            placeholder="16"
            min="0"
            max="1000"
            fullWidth
          />

          <Input
            label="Large Spacing (px)"
            type="number"
            value={formData.spacing.large}
            onChange={(e) =>
              handleInputChange("spacing.large", parseInt(e.target.value) || 0)
            }
            error={errors["spacing.large"]}
            placeholder="24"
            min="0"
            max="1000"
            fullWidth
          />
        </div>
      </Card>

      {/* Chart Colors */}
      <Card variant="glass" padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-md">
          Chart Color Palette
        </h3>

        <Textarea
          label="Chart Series Colors"
          value={formData.chartSeriesPalette.join("\n")}
          onChange={(e) => handleChartColorsChange(e.target.value)}
          error={errors.chartSeriesPalette}
          placeholder="#3b82f6&#10;#10b981&#10;#f59e0b&#10;#ef4444&#10;#8b5cf6"
          helperText="Enter one color per line (hex, rgb, or named colors)"
          rows={5}
          fullWidth
        />

        {/* Color Preview */}
        {formData.chartSeriesPalette.length > 0 && (
          <div className="mt-md">
            <p className="text-sm text-[var(--color-text-secondary)] mb-2">
              Preview:
            </p>
            <div className="flex flex-wrap gap-2">
              {formData.chartSeriesPalette.map((color, index) => (
                <div
                  key={index}
                  className="w-8 h-8 rounded-md shadow-1 border border-white/20"
                  style={{ backgroundColor: color }}
                  title={`Color ${index + 1}: ${color}`}
                />
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Submit Error */}
      {submitError && (
        <Card
          variant="glass"
          padding="md"
          className="border-l-4 border-[var(--color-error)]"
        >
          <div className="flex items-center">
            <svg
              className="w-5 h-5 text-[var(--color-error)] mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
            <p className="text-[var(--color-error)]">{submitError}</p>
          </div>
        </Card>
      )}

      {/* Form Actions */}
      <div className="flex justify-end space-x-md pt-lg border-t border-[var(--color-border)]">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          loading={isSubmitting}
          disabled={isSubmitting}
        >
          {isEditing ? "Update Brand Kit" : "Create Brand Kit"}
        </Button>
      </div>
    </form>
  );
};

export default BrandKitForm;
