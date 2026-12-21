/* Esqueleto mientras llega el resumen del perfil. */
import { PANEL } from './paneles';

export function PanelCargando() {
  return (
    <div className={PANEL} role="status">
      <p className="m-0 text-base font-bold text-menu-ink">Cargando tu historial de juego…</p>
      <div className="mt-4 h-40 rounded-lg bg-[#34465b] motion-safe:animate-pulse" aria-hidden="true" />
    </div>
  );
}

export default PanelCargando;
