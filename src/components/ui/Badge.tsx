type VarianteBadge = "info" | "exito" | "advertencia" | "error" | "neutral";

interface BadgeProps {
  variante?: VarianteBadge;
  children: React.ReactNode;
  className?: string;
}

const varianteClasses: Record<VarianteBadge, string> = {
  info: "bg-blue-100 text-blue-800",
  exito: "bg-green-100 text-green-800",
  advertencia: "bg-yellow-100 text-yellow-800",
  error: "bg-red-100 text-red-800",
  neutral: "bg-gris-100 text-gris-700",
};

export function Badge({
  variante = "neutral",
  children,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
        ${varianteClasses[variante]}
        ${className}
      `}
    >
      {children}
    </span>
  );
}
