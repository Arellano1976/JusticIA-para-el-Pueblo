import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PROMO_CODIGO } from "@/config/precios";

interface EscritoCardProps {
  id: string;
  nombre: string;
  descripcion: string;
  icono: string;
  precio: string;
  disponible: boolean;
  /** Si la promoción está vigente: precio tachado + "Gratis con el código PRUEBA" */
  promoActiva?: boolean;
}

export function EscritoCard({
  id,
  nombre,
  descripcion,
  icono,
  precio,
  disponible,
  promoActiva = false,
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
          promoActiva ? (
            <div>
              <div className="text-sm font-medium text-gris-400/60 line-through">
                {precio}
              </div>
              <div className="text-sm font-bold text-gris-500">
                Gratis{" "}
                <span className="font-medium">
                  con el código {PROMO_CODIGO}
                </span>
              </div>
            </div>
          ) : (
            <div className="text-sm font-medium text-gris-400">{precio}</div>
          )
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
        <div className="flex items-end justify-between gap-2">
          {promoActiva ? (
            <div>
              <span className="text-sm font-bold text-azul-marino/50 line-through">
                {precio}
              </span>
              <div className="text-sm font-bold text-rojo-patrio">
                Gratis{" "}
                <span className="font-medium text-gris-700">
                  con el código {PROMO_CODIGO}
                </span>
              </div>
            </div>
          ) : (
            <span className="text-sm font-bold text-azul-marino">{precio}</span>
          )}
          <span className="text-sm font-medium text-rojo-patrio shrink-0">
            Empezar &rarr;
          </span>
        </div>
      </Card>
    </Link>
  );
}
