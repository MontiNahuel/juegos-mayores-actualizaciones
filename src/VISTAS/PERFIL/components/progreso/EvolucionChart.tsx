import { useState } from 'react';
import {
  formatearFechaCorta, formatearMes, nombreMesCorto, numeroProgreso, type ResultadoMes,
} from '../../utils/perfilUtils';

const MARCAS = [0, 25, 50, 75, 100];

interface EvolucionChartProps {
  serie: ResultadoMes[];
  actual: string;
  hasta: string;
}

export function EvolucionChart({ serie, actual, hasta }: EvolucionChartProps) {
  const [mesElegido, setMesElegido] = useState<string>();
  const elegido = serie.find((punto) => punto.mes === mesElegido)
    ?? [...serie].reverse().find((punto) => punto.total > 0)
    ?? serie[serie.length - 1];
  const posicion = (indice: number) => ((indice + 0.5) / serie.length) * 100;
  const tieneDatos = serie.some((punto) => punto.total > 0);

  if (!tieneDatos) {
    return (
      <p className="m-0 rounded-xl border border-[#52647b] px-4 py-8 text-center text-menu-copy">
        Todavía no hay resultados calificados en estos seis meses. Cuando termines un desafío,
        vas a ver tu resultado en el gráfico.
      </p>
    );
  }

  return (
    <figure className="m-0">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-menu-copy">
        <span className="font-bold text-menu-ink">Resultados con S o A</span>
        <span className="flex items-center gap-2">
          <span className="size-2.5 rounded-full border-2 border-[#99dcd1]" aria-hidden="true" />
          Mes en curso
        </span>
      </figcaption>
      <div className="relative ml-12 h-40 sm:h-56" aria-hidden="true">
        {MARCAS.map((marca) => (
          <div key={marca} className="absolute inset-x-0 border-t border-[#52647b]/80" style={{ bottom: `${marca}%` }}>
            <span className="absolute right-full mr-2 -translate-y-1/2 text-sm whitespace-nowrap text-menu-copy tabular-nums">
              {marca}%
            </span>
          </div>
        ))}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          {serie.map((punto, indice) => {
            const anterior = serie[indice - 1];
            if (anterior?.porcentaje == null || punto.porcentaje == null) return null;
            return (
              <line
                key={punto.mes}
                x1={posicion(indice - 1)}
                x2={posicion(indice)}
                y1={100 - anterior.porcentaje}
                y2={100 - punto.porcentaje}
                className="stroke-[#99dcd1]"
                strokeWidth="2"
                strokeDasharray={punto.mes === actual ? '5 5' : undefined}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        {serie.map((punto, indice) => punto.porcentaje !== null && (
          <span
            key={punto.mes}
            className={`absolute size-3 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-[#99dcd1] ${punto.mes === actual ? 'bg-menu-panel' : 'bg-[#99dcd1]'} ${punto.mes === elegido.mes ? 'outline-2 outline-offset-2 outline-[#99dcd1]' : ''}`}
            style={{ left: `${posicion(indice)}%`, bottom: `${punto.porcentaje}%` }}
          />
        ))}
      </div>
      <div
        className="mt-2 ml-12 grid"
        style={{ gridTemplateColumns: `repeat(${serie.length}, minmax(0, 1fr))` }}
        role="group"
        aria-label="Consultar resultados por mes"
      >
        {serie.map((punto) => (
          <button
            key={punto.mes}
            type="button"
            aria-label={`${formatearMes(punto.mes)}${punto.mes === actual ? ', en curso' : ''}`}
            aria-pressed={punto.mes === elegido.mes}
            onClick={() => setMesElegido(punto.mes)}
            className={`min-h-11 cursor-pointer rounded-lg px-0.5 text-sm font-bold whitespace-nowrap capitalize ${punto.mes === elegido.mes ? 'bg-[#99dcd1]/15 text-[#99dcd1]' : 'text-menu-copy hover:bg-white/5'}`}
          >
            {nombreMesCorto(punto.mes)}
          </button>
        ))}
      </div>
      <p className="mt-3 mb-0 border-t border-[#52647b] pt-3 text-sm leading-relaxed text-menu-copy" aria-live="polite">
        <strong className="font-bold text-menu-ink">{formatearMes(elegido.mes)}</strong>
        {elegido.mes === actual && ` (hasta el ${formatearFechaCorta(hasta)})`}
        {' · '}
        {elegido.porcentaje === null
          ? 'Sin resultados calificados'
          : `${numeroProgreso.format(elegido.altas)} de ${numeroProgreso.format(elegido.total)} resultados con S o A (${numeroProgreso.format(elegido.porcentaje)} %)`}
      </p>
    </figure>
  );
}
