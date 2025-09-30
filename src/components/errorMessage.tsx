import React from "react";

type Variant = "error" | "warning" | "success";

interface Props {
  title?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  style?: React.CSSProperties;
}

const variantColors: Record<Variant, { background: string; color: string }> = {
  error: { background: "#ef4444", color: "#ffffff" },   // vermelho
  warning: { background: "#f59e0b", color: "#000000" }, // amarelo (texto escuro)
  success: { background: "#10b981", color: "#ffffff" }, // verde
};

export default function ErrorMessage({
  title,
  children,
  variant = "error",
  className,
  style,
}: Props) {
  const colors = variantColors[variant];

  return (
    <div
      className={className}
      style={{
        background: colors.background,
        color: colors.color,
        padding: "0.5rem",
        borderRadius: 4,
        fontSize: "0.875rem",
        ...style,
      }}
      role="status"
      aria-live="polite"
    >
      {title && (
        <div style={{ fontWeight: 600, marginBottom: 6 }}>{title}</div>
      )}
      <div>{children}</div>
    </div>
  );
}
