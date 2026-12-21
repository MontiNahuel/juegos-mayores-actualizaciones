import { IonIcon } from '@ionic/react';
import { flameOutline, ribbonOutline, starOutline } from 'ionicons/icons';

interface SuscripcionPerfilProps {
  esPremium: boolean;
  isLoading: boolean;
  diasDesbloqueados: number;
  onMejorar: () => void;
}

export function SuscripcionPerfil({
  esPremium,
  isLoading,
  diasDesbloqueados,
  onMejorar,
}: SuscripcionPerfilProps) {
  return (
    <section
      aria-labelledby="perfil-suscripcion"
      aria-busy={isLoading}
      className="mb-7 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl border border-[#ecd098]/35 bg-[#ecd098]/8 px-5 py-4 sm:px-6"
    >
      <div className="flex min-w-0 items-start gap-3">
        <IonIcon icon={ribbonOutline} className="mt-0.5 shrink-0 text-2xl text-[#ecd098]" aria-hidden="true" />
        <div>
          <h2 id="perfil-suscripcion" className="m-0! text-lg! leading-tight! font-bold! text-[#ecd098]">
            {isLoading ? 'Suscripción' : esPremium ? 'Plan Premium' : 'Plan básico'}
          </h2>
          <p className="mt-1 mb-0 text-sm leading-normal text-menu-copy sm:text-base">
            {isLoading
              ? 'Consultando tu plan…'
              : esPremium
                ? 'Tenés acceso a todo el archivo de desafíos.'
                : diasDesbloqueados === 0
                  ? 'Usá tus puntos para abrir desafíos de días anteriores.'
                  : `Ya abriste ${diasDesbloqueados} ${diasDesbloqueados === 1 ? 'día' : 'días'} del archivo con tus puntos.`}
          </p>
        </div>
      </div>
      {!isLoading && !esPremium && (
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={onMejorar}
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border-0 bg-[#ecd098] px-4 py-2 text-sm font-extrabold text-[#172433] transition-colors hover:bg-[#f3deaf]"
        >
          Mejorar suscripción
        </button>
      )}
    </section>
  );
}

interface ResumenTarjetasProps {
  racha: number;
  rachaHoyIngresada: boolean;
  puntos: number;
  isLoading: boolean;
}

export function ResumenTarjetas({
  racha,
  rachaHoyIngresada,
  puntos,
  isLoading,
}: ResumenTarjetasProps) {
  return (
    <dl aria-label="Tu racha y tus puntos" aria-busy={isLoading} className="mt-6 mb-0 grid gap-x-8 divide-y divide-[#52647b] border-y border-[#52647b] sm:grid-cols-2 sm:divide-none">
      <div className="py-4">
        <dt className="flex items-center gap-2 font-semibold text-menu-copy">
          <IonIcon icon={flameOutline} className="text-[#ecd098]" aria-hidden="true" />
          Racha actual
        </dt>
        <dd className="mt-1 ml-0">
          <strong className="text-xl font-bold tabular-nums">
            {isLoading ? 'Cargando…' : `${racha.toLocaleString('es-AR')} ${racha === 1 ? 'día seguido' : 'días seguidos'}`}
          </strong>
          {!isLoading && (
            <p className="mt-1 mb-0 text-sm text-menu-copy">
              {rachaHoyIngresada
                ? 'Tu ingreso de hoy ya cuenta para la racha.'
                : 'Cada día que ingresás suma a tu racha.'}
            </p>
          )}
        </dd>
      </div>
      <div className="py-4">
        <dt className="flex items-center gap-2 font-semibold text-menu-copy">
          <IonIcon icon={starOutline} className="text-[#ecd098]" aria-hidden="true" />
          Saldo de puntos
        </dt>
        <dd className="mt-1 ml-0">
          <strong className="text-xl font-bold tabular-nums">
            {isLoading ? 'Cargando…' : `${puntos.toLocaleString('es-AR')} ${puntos === 1 ? 'punto disponible' : 'puntos disponibles'}`}
          </strong>
          {!isLoading && <p className="mt-1 mb-0 text-sm text-menu-copy">Para pedir pistas o desbloquear días del archivo.</p>}
        </dd>
      </div>
    </dl>
  );
}
