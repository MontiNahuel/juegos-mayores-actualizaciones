/* Logros por juego y periodo. */
import { useState } from 'react';
import { IonIcon } from '@ionic/react';
import { appsOutline } from 'ionicons/icons';
import { MedallasJuegoCard, type PeriodoMedallas } from './MedallasJuegoCard';
import { JUEGOS_PERFIL, type JuegoPerfil } from './perfilGames';
import type { MedallasMes, MedallasPorCalificacion, RendimientoJuego } from '../../services/perfilService';
import {
  formatearMes,
  medallasDe,
  medallasDeRendimiento,
  rendimientoAgregado,
  sumarMedallas,
  totalMedallasContadas,
} from '../../utils/perfilUtils';
import { COPIA_SECCION, TITULO_SECCION } from '../paneles';

const TODOS: JuegoPerfil = {
  id: 'todos',
  corto: 'Todos',
  titulo: 'Todos los juegos',
  enfoque: 'Medallas en los cuatro juegos con calificación',
  acento: '#8bd9cc',
  icono: appsOutline,
};
const JUEGOS = [TODOS, ...JUEGOS_PERFIL];
const IDS_JUEGOS = JUEGOS_PERFIL.map((juego) => juego.id);

function medallasDelFiltro(
  juegos: Record<string, MedallasPorCalificacion> | undefined,
  id: string,
): MedallasPorCalificacion {
  return id === TODOS.id
    ? sumarMedallas(IDS_JUEGOS.map((juego) => medallasDe(juegos, juego)))
    : medallasDe(juegos, id);
}

interface MedallasSectionProps {
  meses: MedallasMes[] | undefined;
  historico: Record<string, MedallasPorCalificacion> | undefined;
  rendimiento: Record<string, RendimientoJuego> | undefined;
  actual: string;
}

export function MedallasSection({ meses, historico, rendimiento, actual }: MedallasSectionProps) {
  const opciones = meses?.some(({ mes }) => mes === actual)
    ? meses
    : [{ mes: actual, juegos: {} }, ...(meses ?? [])];
  const [mesElegido, setMes] = useState(actual);
  const [juegoId, setJuegoId] = useState(TODOS.id);
  const [periodo, setPeriodo] = useState<PeriodoMedallas>('mes');

  const bloque = opciones.find(({ mes }) => mes === mesElegido) ??
    opciones.find(({ mes }) => mes === actual);
  const mes = bloque?.mes ?? actual;
  const esHistorico = periodo === 'historico';
  const fuente = esHistorico ? historico : bloque?.juegos;
  const juego = JUEGOS.find(({ id }) => id === juegoId) ?? TODOS;
  const esTodos = juego.id === TODOS.id;
  const rendimientoDelJuego = esTodos
    ? rendimientoAgregado(rendimiento, IDS_JUEGOS)
    : medallasDeRendimiento(rendimiento, juego.id);
  const juegosConMedallas = IDS_JUEGOS.filter(
    (id) => totalMedallasContadas(medallasDe(fuente, id)) > 0,
  ).length;

  return (
    <section className="mt-9" aria-labelledby="perfil-medallas">
      <h2 id="perfil-medallas" className={TITULO_SECCION}>Medallas</h2>
      <p className={COPIA_SECCION}>
        Consultá qué calificaciones ganaste y tus marcas de tiempo por juego.
      </p>

      <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-3">
        <label className="flex flex-col gap-1 text-sm font-bold text-menu-copy">
          Periodo
          <select
            value={esHistorico ? 'historico' : mes}
            onChange={({ target }) => {
              if (target.value === 'historico') {
                setPeriodo('historico');
              } else {
                setMes(target.value);
                setPeriodo('mes');
              }
            }}
            className="min-h-11 max-w-full cursor-pointer rounded-[10px] border border-[#526176] bg-[#263548] px-3 text-base text-menu-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8bd9cc]"
          >
            {opciones.map(({ mes }) => (
              <option key={mes} value={mes}>{formatearMes(mes)}</option>
            ))}
            <option value="historico">Histórico</option>
          </select>
        </label>
        <div role="group" aria-label="Filtrar medallas por juego" className="flex flex-wrap gap-2">
          {JUEGOS.map((item) => {
            const elegido = item.id === juego.id;
            const total = totalMedallasContadas(medallasDelFiltro(fuente, item.id));
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={elegido}
                onClick={() => setJuegoId(item.id)}
                className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border px-3 py-2 text-sm font-bold transition-colors ${
                  elegido
                    ? 'border-[#8bd9cc]/55 bg-[#8bd9cc]/12 text-[#99dcd1]'
                    : 'border-[#52647b] text-menu-copy hover:bg-[#263548] hover:text-menu-ink'
                }`}
              >
                <IonIcon icon={item.icono} className="size-4 shrink-0" aria-hidden="true" />
                <span>{item.corto}</span>
                <span className="font-normal tabular-nums">
                  {total}<span className="sr-only"> {total === 1 ? 'medalla' : 'medallas'}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <MedallasJuegoCard
        juego={juego}
        periodo={esHistorico ? 'Histórico' : formatearMes(mes)}
        sellos={medallasDelFiltro(fuente, juego.id)}
        rendimiento={rendimientoDelJuego}
        esTodos={esTodos}
        juegosConMedallas={juegosConMedallas}
      />
    </section>
  );
}

export default MedallasSection;
