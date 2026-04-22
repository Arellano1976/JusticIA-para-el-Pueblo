"use client";

interface MarcaDeAguaProps {
  children: React.ReactNode;
}

export function MarcaDeAgua({ children }: MarcaDeAguaProps) {
  return (
    <div
      className="relative overflow-hidden"
      style={{ userSelect: "none", WebkitUserSelect: "none" }}
      onContextMenu={(e) => e.preventDefault()}
      onCopy={(e) => e.preventDefault()}
    >
      {children}
      <div
        className="absolute inset-0 pointer-events-none z-10 overflow-hidden"
        aria-hidden="true"
        style={{
          background: `repeating-linear-gradient(
            -45deg,
            transparent,
            transparent 80px,
            rgba(200, 0, 0, 0.06) 80px,
            rgba(200, 0, 0, 0.06) 82px
          )`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "-50%",
            width: "200%",
            height: "200%",
            transform: "rotate(-35deg)",
            display: "flex",
            flexWrap: "wrap",
            gap: "0px",
          }}
        >
          {Array.from({ length: 300 }).map((_, i) => (
            <span
              key={i}
              style={{
                display: "block",
                whiteSpace: "nowrap",
                color: "rgba(180, 0, 0, 0.12)",
                padding: "15px 25px",
                fontSize: "16px",
                fontWeight: "bold",
                lineHeight: "50px",
                letterSpacing: "2px",
              }}
            >
              VISTA PREVIA — JusticIA para el Pueblo
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
