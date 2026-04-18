/**
 * Emails de cuentas administradoras.
 * Los admins no pagan por generar ni descargar documentos,
 * y no requieren suscripción mensual.
 */
export const ADMIN_EMAILS: string[] = [
  "arturo_arellano@hotmail.com",
];

/**
 * Verifica si un email pertenece a un administrador.
 */
export function isAdmin(email: string | undefined | null): boolean {
  if (!email) return false;
  return ADMIN_EMAILS.includes(email.toLowerCase());
}
