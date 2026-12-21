/* Calendario de práctica con el volumen de desafíos por día. */
import {
  construirGrillaActividad,
  desafiosCompletados,
  diasActivos,
  formatearFechaCorta,
  formatearFechaLarga,
  inicioConstancia,
  type NivelActividad,
} from '../../utils/perfilUtils';

interface ActividadHeatmapProps {
  desde: string;
  hasta: string;
  actividad: string[];
  completadasPorDia?: Record<string, number>;
}

const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const ESTILO_NIVEL: Record<NivelActividad, string> = {
  0: 'bg-[#34465b] text-menu-copy',
  1: 'bg-[#8bd9cc]/30 text-menu-ink',
  2: 'bg-[#8bd9cc]/65 text-[#101a26]',
  3: 'bg-[#8bd9cc] text-[#101a26]',
};

const ESCALA = [
  { nivel: 0, etiqueta: '0' },
  { nivel: 1, etiqueta: '1' },
  { nivel: 2, etiqueta: '2' },
  { nivel: 3, etiqueta: '3 o más' },
] as const;

export function ActividadHeatmap({
  desde,
  hasta,
  actividad,
  completadasPorDia,
}: ActividadHeatmapProps) {
  const inicio = inicioConstancia(hasta);
  const desdeVisible = desde > inicio ? desde : inicio;
  const semanas = construirGrillaActividad(desdeVisible, hasta, actividad, completadasPorDia);
  const ingresos = diasActivos(actividad, desdeVisible, hasta);
  const completadas = desafiosCompletados(completadasPorDia, desdeVisible, hasta);
  const diasConDesafios = semanas.flatMap(({ celdas }) => celdas).filter(
    ({ fuera, completadas }) => !fuera && completadas > 0,
  ).length;

  return (
    <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(10rem,0.65fr)]">
      <div className="min-w-0">
        <table className="-m-0.5 w-[calc(100%+4px)] table-fixed border-separate border-spacing-0.5 text-center">
          <caption className="mb-2 text-left text-sm font-bold text-menu-ink">
            {formatearFechaCorta(desdeVisible)} al {formatearFechaCorta(hasta)}
          </caption>
          <thead>
            <tr>
              {DIAS.map((dia) => (
                <th key={dia} scope="col" className="pb-1 text-xs font-semibold text-menu-copy">
                  {dia}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {semanas.map(({ celdas }) => (
              <tr key={celdas[0].fecha}>
                {celdas.map((celda) => (
                  <td key={celda.fecha} className="p-0.5">
                    {!celda.fuera && (
                      <span
                        className={`flex min-h-8 items-center justify-center rounded-md text-xs font-bold tabular-nums ${ESTILO_NIVEL[celda.nivel]} ${celda.esHoy ? 'ring-2 ring-[#edd499] ring-inset' : ''}`}
                        title={`${formatearFechaLarga(celda.fecha)} · ${celda.completadas} ${celda.completadas === 1 ? 'desafío' : 'desafíos'}`}
                      >
                        <span aria-hidden="true">{Number(celda.fecha.slice(-2))}</span>
                        <span className="sr-only">
                          {formatearFechaLarga(celda.fecha)}, {celda.completadas}{' '}
                          {celda.completadas === 1 ? 'desafío completado' : 'desafíos completados'}
                        </span>
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-menu-copy">
          <span>Desafíos por día</span>
          {ESCALA.map(({ nivel, etiqueta }) => (
            <span key={nivel} className="inline-flex items-center gap-1">
              <span className={`size-3.5 rounded-[3px] ${ESTILO_NIVEL[nivel]}`} aria-hidden="true" />
              {etiqueta}
            </span>
          ))}
        </div>
      </div>
      <div className="xl:pt-7">
        <dl className="m-0 divide-y divide-[#52647b] text-sm">
          <div className="flex items-baseline justify-between gap-3 pb-2">
            <dt className="text-menu-copy">Desafíos completados</dt>
            <dd className="m-0 text-lg font-bold text-[#99dcd1] tabular-nums">{completadas}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 py-2">
            <dt className="text-menu-copy">Días con desafíos completados</dt>
            <dd className="m-0 text-lg font-bold tabular-nums">{diasConDesafios}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 pt-2">
            <dt className="text-menu-copy">Días que ingresaste</dt>
            <dd className="m-0 text-lg font-bold tabular-nums">{ingresos}</dd>
          </div>
        </dl>
        {completadas === 0 && (
          <p className="mt-3 mb-0 text-sm leading-normal text-menu-copy">
            Cuando completes un desafío, su día queda marcado acá.
          </p>
        )}
      </div>
    </div>
  );
}

export default ActividadHeatmap;
