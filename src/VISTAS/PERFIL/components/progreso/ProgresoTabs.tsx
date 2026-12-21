export type VistaProgreso = 'linea' | 'practica';

const BOTON_VISTA =
  'min-h-11 cursor-pointer border-b-2 px-1 font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3d894]';

const VISTAS: { valor: VistaProgreso; etiqueta: string }[] = [
  { valor: 'linea', etiqueta: 'Evolución' },
  { valor: 'practica', etiqueta: 'Práctica por área' },
];

interface ProgresoTabsProps {
  vista: VistaProgreso;
  onCambiar: (vista: VistaProgreso) => void;
}

export function ProgresoTabs({ vista, onCambiar }: ProgresoTabsProps) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-4" role="group" aria-label="Vista del progreso">
      {VISTAS.map((opcion) => (
        <button
          key={opcion.valor}
          type="button"
          onClick={() => onCambiar(opcion.valor)}
          aria-pressed={vista === opcion.valor}
          className={`${BOTON_VISTA} ${
            vista === opcion.valor
              ? 'border-[#99dcd1] text-[#99dcd1]'
              : 'border-transparent text-menu-copy hover:text-menu-ink'
          }`}
        >
          {opcion.etiqueta}
        </button>
      ))}
    </div>
  );
}
