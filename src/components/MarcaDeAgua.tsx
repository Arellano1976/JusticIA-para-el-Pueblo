interface MarcaDeAguaProps {
  children: React.ReactNode;
}

export function MarcaDeAgua({ children }: MarcaDeAguaProps) {
  return (
    <div
      className="relative no-select overflow-hidden"
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
      <div
        className="absolute inset-0 pointer-events-none z-10 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-[-50%] flex flex-wrap gap-0"
          style={{
            transform: "rotate(-35deg)",
            width: "200%",
            height: "200%",
          }}
        >
          {Array.from({ length: 200 }).map((_, i) => (
            <span
              key={i}
              className="block whitespace-nowrap text-sm font-bold"
              style={{
                color: "rgba(0, 0, 0, 0.08)",
                padding: "20px 30px",
                fontSize: "14px",
                lineHeight: "60px",
              }}
            >
              JusticIA para el Pueblo — DOCUMENTO DE VISTA PREVIA
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
