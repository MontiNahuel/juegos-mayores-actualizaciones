import { mensajePractica, numeroProgreso, type PracticaAnual } from '../../utils/perfilUtils';
import { JUEGOS_PERFIL } from '../medallas/perfilGames';
import { TextoMensaje } from './TextoMensaje';

export function PracticaChart({ practica, anio }: { practica: PracticaAnual; anio: string }) {
  return (
    <div>
      <p className="mt-0 mb-4 text-menu-copy">
        <strong className="font-extrabold text-menu-ink tabular-nums">
          {numeroProgreso.format(practica.total)} {practica.total === 1 ? 'medalla' : 'medallas'}
        </strong>
        {' en '}{anio}. Las medallas de cada juego se agrupan por la habilidad que más pone en práctica.
      </p>
      <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 sm:gap-x-8">
        {practica.ejes.map((eje) => {
          const juego = JUEGOS_PERFIL.find((item) => item.id === eje.juego);
          return (
            <li key={eje.juego}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <strong className="block leading-snug text-menu-ink">{eje.etiqueta}</strong>
                  <span className="text-sm text-menu-copy">{juego?.titulo}</span>
                </div>
                <span className="shrink-0 text-lg font-extrabold text-menu-ink tabular-nums">
                  {numeroProgreso.format(eje.total)}
                  <span className="sr-only">{eje.total === 1 ? ' medalla' : ' medallas'}</span>
                </span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-[#52647b]/60" aria-hidden="true">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${(eje.total / Math.max(1, practica.record)) * 100}%`, backgroundColor: juego?.acento }}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 border-t border-[#52647b] pt-3">
        <TextoMensaje partes={mensajePractica(practica)} />
      </div>
    </div>
  );
}
