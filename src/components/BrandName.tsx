interface BrandNameProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-2xl md:text-3xl",
  xl: "text-3xl md:text-4xl lg:text-5xl",
};

export function BrandName({ size = "md", className = "" }: BrandNameProps) {
  return (
    <span className={`font-bold ${sizeClasses[size]} ${className}`}>
      <span style={{ color: "#1B3A6B" }}>Justic</span>
      <span style={{ color: "#C41E3A" }}>IA</span>
      <span style={{ color: "#1B3A6B" }}> para el Pueblo</span>
    </span>
  );
}
