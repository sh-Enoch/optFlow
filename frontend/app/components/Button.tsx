import React from "react";
import { Loader2 } from "lucide-react"; // ✅ CORRECT
import Link from "next/link";

type button_variant = "primary" | "secondary" | "outline";
type button_size = "sm" | "md" | "lg";

type ButtonBaseProps = {
  variant?: button_variant;
  size?: button_size;
  is_loading?: boolean;
  left_icon?: React.ReactNode;
  right_icon?: React.ReactNode;
  full_width?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonAsLink = ButtonBaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variant_styles: Record<button_variant, string> = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 focus-visible:ring-blue-300",
  secondary:
    "bg-gray-100 text-gray-900 hover:bg-gray-200 active:bg-gray-300 focus-visible:ring-gray-300",
  outline:
    "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-400 active:bg-gray-100 focus-visible:ring-gray-300",
};

const size_styles: Record<button_size, string> = {
  sm: "px-3 py-1.5 text-base gap-1.5",
  md: "px-4 py-2 text-base gap-2",
  lg: "px-6 py-3 text-lg gap-2.5",
};

function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    is_loading = false,
    left_icon,
    right_icon,
    full_width = false,
    className = "",
    children,
  } = props;

  const shared_styles = `
        inline-flex items-center justify-center
        font-medium rounded-lg
        transition-all duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none
        active:scale-[0.98]
        ${variant_styles[variant]}
        ${size_styles[size]}
        ${full_width ? "w-full" : ""}
        ${className}
    `.trim();

  const content = (
    <>
      {is_loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : (
        left_icon && <span className="flex items-center">{left_icon}</span>
      )}
      <span>{children}</span>
      {!is_loading && right_icon && (
        <span className="flex items-center">{right_icon}</span>
      )}
    </>
  );
  if ("href" in props && props.href) {
    const { href, ...link_props } = props as ButtonAsLink;
    return (
      <Link href={href} className={shared_styles} {...link_props}>
        {content}
      </Link>
    );
  }

  const { disabled, ...button_props } = props as ButtonAsButton;
  const isDisabled = Boolean(disabled || is_loading);

  return (
    <button
      className={shared_styles}
      disabled={isDisabled}
      {...button_props}
    >
      {content}
    </button>
  );
}

export default Button;
