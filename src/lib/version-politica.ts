/**
 * Fecha de «Última actualización» de la política de datos de la web
 * (`pages/politica-de-datos.astro`) y, con ella, la versión que guarda el alta de
 * prueba como prueba de la autorización (`altas_prueba.data_consent_policy_version`
 * en el backend, hotfix del 30-nov-2026).
 *
 * UNA sola constante para las dos cosas: la fecha que ve la persona y la que queda
 * guardada no pueden separarse. Al cambiar el texto de la política, se cambia esta
 * fecha en el mismo commit.
 */
export const POLITICA_DATOS_FECHA = "2026-11-30";

/** Lo que se manda al backend: «web-AAAA-MM-DD» (la app manda «app-…»). */
export const POLITICA_DATOS_VERSION = `web-${POLITICA_DATOS_FECHA}`;

const MESES = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

/** «2026-11-30» → «30 de noviembre de 2026». */
export function fechaLarga(iso: string): string {
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} de ${MESES[m - 1]} de ${a}`;
}
