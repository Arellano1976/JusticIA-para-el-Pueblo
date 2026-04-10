interface ProgressBarProps {
  pasoActual: number;
  totalPasos: number;
  className?: string;
}

export function ProgressBar({
  pasoActual,
  totalPasos,
  className = "",
}: ProgressBarProps) {
  const porcentaje = Math.round((pasoActual / totalPasos) * 100);

  return (
    <div className={`w-full ${className}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gris-600">
          Paso {pasoActual} de {totalPasos}
        </span>
        <span className="text-sm font-medium text-azul-marino">
          {porcentaje}%
        </span>
      </div>
      <div className="w-full h-2.5 bg-gris-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-azul-marino rounded-full transition-all duration-500 ease-out"
          style={{ width: `${porcentaje}%` }}
          role="progressbar"
          aria-valuenow={pasoActual}
          aria-valuemin={1}
          aria-valuemax={totalPasos}
          aria-label={`Paso ${pasoActual} de ${totalPasos}`}
        />
      </div>
    </div>
  );
}
