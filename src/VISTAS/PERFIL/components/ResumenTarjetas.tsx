/* Tarjetas de racha, puntos y suscripción. */
import { IonIcon } from '@ionic/react';
import { flameOutline, ribbonOutline, sparklesOutline, starOutline } from 'ionicons/icons';
import { PANEL } from './paneles';

interface ResumenTarjetasProps {
  racha: number;
  rachaHoyIngresada: boolean;
  puntos: number;
  isLoading: boolean;
  esPremium: boolean;
  diasDesbloqueados: string[];
  onMejorar: () => void;
}

export function ResumenTarjetas({
  racha,
  rachaHoyIngresada,
  puntos,
  isLoading,
  esPremium,
  diasDesbloqueados,
  onMejorar,
}: ResumenTarjetasProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
      <section className={`${PANEL} flex flex-col gap-1`} aria-label="Racha actual">
        <span className="flex items-center gap-2 text-sm text-menu-copy">
          <IonIcon icon={flameOutline} className="text-[#edd499]" aria-hidden="true" />
          Racha actual
        </span>
        <strong className="text-[2rem] leading-tight font-bold text-[#edd499] tabular-nums">
          {racha}
          <span className="ml-1.5 text-base font-semibold">{racha === 1 ? 'día' : 'días'}</span>
        </strong>
        <span className="text-sm leading-snug text-menu-copy">
          {rachaHoyIngresada ? 'Hoy ya contás para la racha.' : 'Ingresá hoy para mantenerla.'}
        </span>
      </section>

      <section className={`${PANEL} flex flex-col gap-1`} aria-label="Puntos acumulados">
        <span className="flex items-center gap-2 text-sm text-menu-copy">
          <IonIcon icon={starOutline} className="text-[#edd499]" aria-hidden="true" />
          Puntos
        </span>
        <strong className="text-[2rem] leading-tight font-bold text-[#edd499] tabular-nums">
          {isLoading ? '…' : puntos.toLocaleString('es-AR')}
        </strong>
        <span className="text-sm leading-snug text-menu-copy">
          Para desbloquear días y pedir pistas.
        </span>
      </section>

      <section
        className="col-span-full flex flex-col gap-4 rounded-2xl bg-[#ecd098] p-5 text-[#172433] sm:flex-row sm:items-center sm:justify-between sm:px-[26px]"
        aria-label="Suscripción"
      >
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-2 text-sm font-bold">
            <IonIcon icon={ribbonOutline} aria-hidden="true" />
            Suscripción
          </span>
          <strong className="text-[2rem] leading-tight font-bold">
            {esPremium ? 'Premium' : 'Básica'}
          </strong>
          <span className="text-sm leading-snug text-[#3d3427]">
            {esPremium
              ? 'Acceso completo al archivo de desafíos.'
              : `${diasDesbloqueados.length} ${
                  diasDesbloqueados.length === 1 ? 'día desbloqueado' : 'días desbloqueados'
                } con puntos.`}
          </span>
        </div>
        {!esPremium && (
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={onMejorar}
            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#172433] px-4 py-2 text-sm font-bold text-[#f3f6fa] transition-colors hover:bg-[#2a394c] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#172433]"
          >
            <IonIcon icon={sparklesOutline} aria-hidden="true" />
            Mejorar suscripción
          </button>
        )}
      </section>
    </div>
  );
}

export default ResumenTarjetas;
