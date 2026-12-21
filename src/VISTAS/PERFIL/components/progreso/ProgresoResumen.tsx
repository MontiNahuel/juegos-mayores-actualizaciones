import { compararEvolucion, formatearMes, numeroProgreso, type ResultadoMes } from '../../utils/perfilUtils';

export function ProgresoResumen({ serie, actual }: { serie: ResultadoMes[]; actual: string }) {
  const comparacion = compararEvolucion(serie, actual);
  if (!comparacion) {
    return (
      <div className="mt-5 rounded-lg bg-[#1b2737]/75 px-4 py-3 text-menu-copy">
        La comparación aparece cuando tengas resultados en dos meses completos.
      </div>
    );
  }

  const { anterior, reciente, diferencia } = comparacion;
  const cambio = diferencia === 0
    ? 'Sin cambios en la proporción'
    : `${diferencia > 0 ? '+' : '−'}${numeroProgreso.format(Math.abs(diferencia))} ${Math.abs(diferencia) === 1 ? 'punto porcentual' : 'puntos porcentuales'}`;

  return (
    <div className="mt-5 grid gap-4 rounded-lg bg-[#1b2737]/75 px-4 py-4 sm:grid-cols-[1.2fr_1fr_1fr]">
      <div>
        <p className="m-0 text-sm font-semibold text-menu-copy">Cambio entre meses completos</p>
        <p className={`mt-1 mb-0 text-xl leading-tight font-extrabold tabular-nums ${diferencia > 0 ? 'text-[#99dcd1]' : 'text-menu-ink'}`}>
          {cambio}
        </p>
      </div>
      <dl className="m-0 col-span-2 grid grid-cols-2 gap-3 max-sm:col-span-1">
        {[anterior, reciente].map((punto) => (
          <div key={punto.mes}>
            <dt className="text-sm font-semibold text-menu-copy">{formatearMes(punto.mes)}</dt>
            <dd className="m-0 mt-1 text-xl leading-tight font-extrabold text-menu-ink tabular-nums">
              {numeroProgreso.format(punto.porcentaje)} %
            </dd>
            <dd className="m-0 mt-1 text-sm text-menu-copy tabular-nums">
              {numeroProgreso.format(punto.altas)} de {numeroProgreso.format(punto.total)} con S o A
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
