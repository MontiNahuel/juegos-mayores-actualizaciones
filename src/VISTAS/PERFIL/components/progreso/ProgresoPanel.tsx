/* Panel de progreso: evolución mensual y práctica por eje, con mensaje contextual. */
import { useState } from 'react';
import type { MedallasMes } from '../../services/perfilService';
import { construirEvolucion, practicaAnual } from '../../utils/perfilUtils';
import { JUEGOS_PERFIL } from '../medallas/perfilGames';
import { EvolucionChart } from './EvolucionChart';
import { PracticaChart } from './PracticaChart';
import { ProgresoResumen } from './ProgresoResumen';
import { ProgresoTabs, type VistaProgreso } from './ProgresoTabs';

interface ProgresoPanelProps {
  meses: MedallasMes[] | undefined;
  actual: string;
  hasta: string;
}

export function ProgresoPanel({ meses, actual, hasta }: ProgresoPanelProps) {
  const [vista, setVista] = useState<VistaProgreso>('linea');
  const [juego, setJuego] = useState('');
  const serie = construirEvolucion(meses, actual, juego);

  return (
    <section
      aria-labelledby="perfil-progreso"
      className="min-w-0 rounded-2xl border border-[#52647b] bg-menu-panel px-4 py-5 sm:px-7 sm:py-6"
    >
      <h2 id="perfil-progreso" className="m-0! text-2xl! leading-tight! font-extrabold! text-menu-ink">
        Tu progreso en los juegos
      </h2>
      <div className="mt-3 mb-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <ProgresoTabs vista={vista} onCambiar={setVista} />
        {vista === 'linea' && (
          <label className="flex flex-wrap items-center gap-2 font-semibold text-menu-copy max-sm:gap-x-3">
            Juego
            <select
              value={juego}
              onChange={(evento) => setJuego(evento.target.value)}
              className="min-h-11 min-w-0 rounded-lg border border-[#52647b] bg-[#1b2737] px-2.5 py-1.5 text-base text-menu-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d894]"
            >
              <option value="">Todos los juegos</option>
              {JUEGOS_PERFIL.map((item) => <option key={item.id} value={item.id}>{item.titulo}</option>)}
            </select>
          </label>
        )}
      </div>
      {vista === 'linea' ? (
        <>
          <EvolucionChart key={juego} serie={serie} actual={actual} hasta={hasta} />
          {serie.some((punto) => punto.total > 0) && (
            <ProgresoResumen serie={serie} actual={actual} />
          )}
          <p className="mt-4 mb-0 max-w-[72ch] text-sm leading-relaxed text-menu-copy">
            Se cuentan todos tus resultados calificados de los últimos seis meses.
            Cuanto mayor sea el porcentaje, más seguido lograste una S o una A, las calificaciones más altas.
            Elegí un juego para comparar tu rendimiento en el mismo tipo de desafío.
          </p>
        </>
      ) : (
        <PracticaChart practica={practicaAnual(meses, actual)} anio={actual.slice(0, 4)} />
      )}
    </section>
  );
}

export default ProgresoPanel;
