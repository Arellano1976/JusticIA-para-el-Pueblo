import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface EscritoCardProps {
  id: string;
  nombre: string;
  descripcion: string;
  icono: string;
  precio: string;
  disponible: boolean;
}

export function EscritoCard({
  id,
  nombre,
  descripcion,
  icono,
  precio,
  disponible,
}: EscritoCardProps) {
  const slug = id.replace(/_/g, "-");

  if (!disponible) {
    return (
      <Card className="opacity-60 relative">
        <Badge variante="neutral" className="absolute top-4 right-4">
          Pronto
        </Badge>
        <div className="text-4xl mb-3">{icono}</div>
        <h3 className="text-lg font-semibold text-gris-700 mb-1">{nombre}</h3>
        <p className="text-sm text-gris-500 mb-4">{descripcion}</p>
        {precio && precio !== "$0 MXN" && (
          <div className="text-sm font-medium text-gris-400">{precio}</div>
        )}
      </Card>
    );
  }

  return (
    <Link href={`/escribir/${slug}`}>
      <Card hover className="h-full">
        <div className="text-4xl mb-3">{icono}</div>
        <h3 className="text-lg font-semibold text-azul-marino mb-1">
          {nombre}
        </h3>
        <p className="text-sm text-gris-600 mb-4">{descripcion}</p>
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-azul-marino">{precio}</span>
          <span className="text-sm font-medium text-rojo-patrio">
            Empezar &rarr;
          </span>
        </div>
      </Card>
    </Link>
  );
}
