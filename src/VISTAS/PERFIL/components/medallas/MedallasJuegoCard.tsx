/* Medallas del periodo y marcas de todos los tiempos. */
import { JUEGOS_PERFIL, type JuegoPerfil } from './perfilGames';
import type { MedallasPorCalificacion, RendimientoJuego } from '../../services/perfilService';
import { SelloMedalla } from './SelloMedalla';
import { TableroFondo } from './TableroFondo';
import {
  CALIFICACIONES_CONTADAS,
  formatearDuracion,
  formatearFechaCorta,
  totalMedallasContadas,
} from '../../utils/perfilUtils';

export type PeriodoMedallas = 'mes' | 'historico';

interface MedallasJuegoCardProps {
  juego: JuegoPerfil;
  periodo: string;
  sellos: MedallasPorCalificacion;
  rendimiento: RendimientoJuego;
  esTodos: boolean;
  juegosConMedallas: number;
}

const DATO = 'm-0 text-sm text-menu-copy';
const VALOR = 'm-0 text-base font-bold text-menu-ink tabular-nums';

export function MedallasJuegoCard({
  juego,
  periodo,
  sellos,
  rendimiento,
  esTodos,
  juegosConMedallas,
}: MedallasJuegoCardProps) {
  const total = totalMedallasContadas(sellos);
  const superiores = (sellos.S ?? 0) + (sellos.A ?? 0);
  const ultimaFecha = rendimiento.ultima_fecha
    ? formatearFechaCorta(rendimiento.ultima_fecha)
    : 'Sin registro';

  return (
    <article
      aria-labelledby={`perfil-juego-${juego.id}`}
      className="relative isolate mt-3 grid gap-6 overflow-hidden rounded-2xl border border-[#52647b] bg-menu-panel p-5 md:p-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
    >
      {!esTodos && <TableroFondo juego={juego} />}
      <div className="relative min-w-0">
        <h3 id={`perfil-juego-${juego.id}`} className="m-0! text-xl! leading-tight! font-bold!">
          {juego.titulo}
        </h3>
        <p className="mt-1 mb-0 text-sm font-semibold" style={{ color: juego.acento }}>
          {juego.enfoque}
        </p>

        <p className="mt-4 mb-1 text-sm text-menu-copy">{periodo}</p>
        {total > 0 ? (
          <>
            <p className="m-0 text-base leading-normal">
              <strong className="font-bold tabular-nums">{total} {total === 1 ? 'medalla ganada' : 'medallas ganadas'}</strong>
              {superiores > 0 && (
                <span className="text-menu-copy">
                  {' · '}{superiores} {superiores === 1 ? 'fue' : 'fueron'} de nivel S o A
                </span>
              )}
            </p>
            {esTodos && (
              <p className="mt-1 mb-0 text-sm text-menu-copy">
                Ganaste medallas en {juegosConMedallas} de {JUEGOS_PERFIL.length} juegos en este periodo.
              </p>
            )}
            <ul className="mt-3 mb-0 flex list-none gap-1.5 p-0 sm:gap-2.5" aria-label="Medallas por calificación">
              {CALIFICACIONES_CONTADAS.map((calificacion) => (
                <SelloMedalla key={calificacion} calificacion={calificacion} cantidad={sellos[calificacion] ?? 0} />
              ))}
            </ul>
          </>
        ) : (
          <p className="m-0 text-base">Todavía no hay medallas para esta selección.</p>
        )}
        {sellos.F > 0 && (
          <p className="mt-2 mb-0 text-sm text-menu-copy">
            {sellos.F} {sellos.F === 1 ? 'resultado' : 'resultados'} con calificación F.
          </p>
        )}
      </div>

      <section className="relative min-w-0 border-t border-[#52647b] pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6" aria-label="Rendimiento histórico">
        <h4 className="m-0! text-base! leading-tight! font-bold!">Tus marcas históricas</h4>
        {rendimiento.completadas > 0 || rendimiento.ultima_fecha ? (
          <dl className="mt-2 mb-0 divide-y divide-[#52647b]">
            <div className="flex items-baseline justify-between gap-2 py-2">
              <dt className={DATO}>Desafíos completados</dt>
              <dd className={VALOR}>{rendimiento.completadas.toLocaleString('es-AR')}</dd>
            </div>
            {!esTodos && (
              <>
                <div className="flex items-baseline justify-between gap-2 py-2">
                  <dt className={DATO}>Mejor tiempo</dt>
                  <dd className={VALOR}>
                    {rendimiento.mejor_tiempo_segundos == null ? 'Sin registro' : formatearDuracion(rendimiento.mejor_tiempo_segundos)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 py-2">
                  <dt className={DATO}>Tiempo promedio</dt>
                  <dd className={VALOR}>
                    {rendimiento.promedio_tiempo_segundos == null ? 'Sin registro' : formatearDuracion(rendimiento.promedio_tiempo_segundos)}
                  </dd>
                </div>
              </>
            )}
            <div className="flex items-baseline justify-between gap-2 pt-2">
              <dt className={DATO}>Último día jugado</dt>
              <dd className={VALOR}>{ultimaFecha}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-2 mb-0 text-sm leading-normal text-menu-copy">
            Tus marcas aparecen al jugar un desafío.
          </p>
        )}
      </section>
    </article>
  );
}

export default MedallasJuegoCard;
