/* Constancia: mapa de actividad y avance hacia el próximo hito de racha. */
import { useMemo } from 'react';
import type { TramoPuntosDiarios } from '../../../utils/rachaUtils';
import { ActividadHeatmap } from './actividad/ActividadHeatmap';
import type { PerfilResumen } from '../services/perfilService';
import { proximoHitoDeRacha } from '../utils/perfilUtils';
import { COPIA_SECCION, PANEL, TITULO_SECCION } from './paneles';

interface ConstanciaSectionProps {
  resumen: PerfilResumen | null;
  racha: number;
  rachaTramosDiarios: TramoPuntosDiarios[];
}

export function ConstanciaSection({
  resumen,
  racha,
  rachaTramosDiarios,
}: ConstanciaSectionProps) {
  const tramos = useMemo(
    () => rachaTramosDiarios.map((tramo) => ({ dias: tramo.dias, valor: tramo.puntos })),
    [rachaTramosDiarios],
  );
  const { siguiente, alcanzados, total } = proximoHitoDeRacha(racha, tramos);
  const diasRestantes = siguiente ? siguiente.dias - racha : 0;

  if (!resumen && total === 0) return null;

  return (
    <section className="mt-9" aria-labelledby="perfil-constancia">
      <h2 id="perfil-constancia" className={TITULO_SECCION}>
        Constancia
      </h2>
      {resumen && (
        <p className={COPIA_SECCION}>Tus visitas y desafíos completados día a día.</p>
      )}
      <div className={`${PANEL} mt-4 grid gap-6 ${resumen && total > 0 ? 'lg:grid-cols-[minmax(0,1fr)_minmax(15rem,0.5fr)]' : ''}`}>
        {resumen && (
          <ActividadHeatmap
            desde={resumen.periodo.desde}
            hasta={resumen.periodo.hasta}
            actividad={resumen.actividad}
            completadasPorDia={resumen.completadas_por_dia}
          />
        )}
        {total > 0 && (
          <section
            className={`min-w-0 ${resumen ? 'border-t border-[#52647b] pt-5 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-6' : ''}`}
            aria-labelledby="perfil-hito"
          >
            <h3 id="perfil-hito" className="m-0! text-lg! font-bold!">Meta de racha</h3>
            {siguiente ? (
              <>
                <p className="mt-2 mb-0 text-lg font-bold tabular-nums">
                  {racha} de {siguiente.dias} días seguidos
                </p>
                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-[#34465b]"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={siguiente.dias}
                  aria-valuenow={racha}
                  aria-valuetext={`${racha} de ${siguiente.dias} días seguidos`}
                  aria-labelledby="perfil-hito"
                >
                  <div
                    className="h-full rounded-full bg-[#edd499]"
                    style={{ width: `${(racha / siguiente.dias) * 100}%` }}
                  />
                </div>
                <p className="mt-3 mb-0 text-sm leading-normal text-menu-copy">
                  {diasRestantes === 1 ? 'Te falta 1 día' : `Te faltan ${diasRestantes} días`} para ganar{' '}
                  <strong className="text-menu-ink">{siguiente.valor} puntos por día</strong>.
                </p>
                <p className="mt-4 mb-0 text-sm leading-normal text-menu-copy">
                  {alcanzados} de {total} hitos alcanzados con tu racha actual.
                </p>
              </>
            ) : (
              <p className="mt-2 mb-0 text-base font-bold">
                Alcanzaste los {total} hitos con tu racha actual.
              </p>
            )}
          </section>
        )}
      </div>
    </section>
  );
}

export default ConstanciaSection;
