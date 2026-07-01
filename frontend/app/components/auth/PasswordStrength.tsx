"use client";

import { useState } from "react";
import { Check, X, Eye, EyeOff } from "lucide-react";

// ─── Types ──────────────────────────────────────────────────────────────────
type PasswordRequirement = {
  regex: RegExp;
  label: string;
};

type PasswordStrengthProps = {
  value: string;
  onChange: (value: string) => void;
  requirements?: PasswordRequirement[];
  minLength?: number;
  label?: string;
  placeholder?: string;
  error?: string;
};

// ─── Default Requirements ───────────────────────────────────────────────────
const DEFAULT_REQUIREMENTS: PasswordRequirement[] = [
  { regex: /[0-9]/, label: "Includes number" },
  { regex: /[a-z]/, label: "Includes lowercase letter" },
  { regex: /[A-Z]/, label: "Includes uppercase letter" },
  { regex: /[$&+,:;=?@#|'<>.^*()%!-]/, label: "Includes special symbol" },
];

// ─── Helper: Calculate Strength ─────────────────────────────────────────────
function getStrength(
  password: string,
  requirements: PasswordRequirement[],
  minLength: number,
) {
  if (password.length === 0) return 0;

  let failedCount = 0;

  // Check length requirement
  if (password.length < minLength) failedCount += 1;

  // Check each regex requirement
  requirements.forEach((req) => {
    if (!req.regex.test(password)) failedCount += 1;
  });

  const totalChecks = requirements.length + 1; // +1 for length
  const strength = Math.max(100 - (100 / totalChecks) * failedCount, 0);

  return strength;
}

function getStrengthLabel(strength: number): string {
  if (strength === 0) return "";
  if (strength <= 25) return "Weak";
  if (strength <= 50) return "Fair";
  if (strength <= 75) return "Good";
  return "Strong";
}

function getStrengthColor(strength: number): string {
  if (strength <= 25) return "bg-red-500";
  if (strength <= 50) return "bg-yellow-500";
  if (strength <= 75) return "bg-blue-500";
  return "bg-green-500";
}

// ─── Sub-component: Single Requirement ──────────────────────────────────────
function PasswordRequirement({
  meets,
  label,
}: {
  meets: boolean;
  label: string;
}) {
  return (
    <div
      className={`flex items-center gap-2 mt-1.5 text-sm ${meets ? "text-green-600" : "text-red-500"}`}
    >
      {meets ? (
        <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
      ) : (
        <X className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} />
      )}
      <span>{label}</span>
    </div>
  );
}

// ─── Sub-component: Strength Bars ───────────────────────────────────────────
function StrengthBars({ strength }: { strength: number }) {
  const segments = 4;

  return (
    <div
      className="flex gap-1 mt-3"
      role="progressbar"
      aria-valuenow={strength}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {Array(segments)
        .fill(0)
        .map((_, index) => {
          const threshold = ((index + 1) / segments) * 100;
          const isActive = strength >= threshold;
          const color = getStrengthColor(strength);

          return (
            <div
              key={index}
              className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                isActive ? color : "bg-gray-200"
              }`}
              aria-label={`Strength segment ${index + 1}`}
            />
          );
        })}
    </div>
  );
}

// ─── Main Component ─────────────────────────────────────────────────────────
export function PasswordStrength({
  value,
  onChange,
  requirements = DEFAULT_REQUIREMENTS,
  minLength = 8,
  label = "Password",
  placeholder = "Enter your password",
  error,
}: PasswordStrengthProps) {
  const [showPassword, setShowPassword] = useState(false);

  const strength = getStrength(value, requirements, minLength);
  const strengthLabel = getStrengthLabel(strength);
  const meetsLength = value.length >= minLength;

  return (
    <div className="space-y-2">
      {/* Password Input */}
      <div>
        <label
          htmlFor="password"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          {label}
        </label>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={`
              w-full rounded-lg border px-3 py-2.5 pr-10 text-sm
              transition-colors outline-none
              focus:ring-2 focus:ring-offset-0
              ${
                error
                  ? "border-red-300 focus:border-red-500 focus:ring-red-200"
                  : "border-gray-300 focus:border-primary-500 focus:ring-primary-200"
              }
            `}
            aria-invalid={!!error}
            aria-describedby={error ? "password-error" : undefined}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label={showPassword ? "Hide password" : "Show password"}
            tabIndex={-1}
          >
            {showPassword ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
        {error && (
          <p id="password-error" className="mt-1 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>

      {/* Strength Bars + Label */}
      {value.length > 0 && (
        <div>
          <StrengthBars strength={strength} />
          <div className="flex justify-between items-center mt-1.5">
            <span className="text-xs text-gray-500">Password strength</span>
            <span
              className={`text-xs font-medium ${
                strength <= 25
                  ? "text-red-600"
                  : strength <= 50
                    ? "text-yellow-600"
                    : strength <= 75
                      ? "text-blue-600"
                      : "text-green-600"
              }`}
            >
              {strengthLabel}
            </span>
          </div>
        </div>
      )}

      {/* Requirements Checklist */}
      {value.length > 0 && (
        <div className="pt-2 border-t border-gray-100">
          <PasswordRequirement
            label={`Has at least ${minLength} characters`}
            meets={meetsLength}
          />
          {requirements.map((req, index) => (
            <PasswordRequirement
              key={index}
              label={req.label}
              meets={req.regex.test(value)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
