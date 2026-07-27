import React from "react";

type InputProps = {
  id: string;
  type?: string;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  icon?: React.ReactNode;
  required?: boolean;
  autoComplete?: string;
  error?: string;
  className?: string;
};

export function Input({
  id,
  type = "text",
  label,
  placeholder,
  value,
  onChange,
  icon,
  required = false,
  autoComplete,
  error,
  className = "",
}: InputProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-base font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full rounded-lg border pl-10 pr-3 py-2.5 text-base outline-none transition-all focus:ring-2 ${
            error
              ? "border-red-300 focus:border-red-500 focus:ring-red-200"
              : "border-gray-300 focus:border-primary-500 focus:ring-primary-200"
          } ${className}`}
          required={required}
          autoComplete={autoComplete}
        />
      </div>
      {error && (
        <p className="text-base text-red-600 animate-in fade-in slide-in-from-top-1 duration-200">
          {error}
        </p>
      )}
    </div>
  );
}
