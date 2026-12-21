import type { SessionUser } from '../../AUTH/sessionStore';

function formatearAlta(valor?: string | null): string | null {
  if (!valor) return null;
  const fecha = new Date(valor);
  if (Number.isNaN(fecha.getTime())) return null;
  return new Intl.DateTimeFormat('es-AR', { month: 'long', year: 'numeric' }).format(fecha);
}

interface PerfilHeaderProps {
  usuario: SessionUser | null;
}

export function PerfilHeader({ usuario }: PerfilHeaderProps) {
  const alta = formatearAlta(usuario?.dateStart);
  const nombre = usuario?.name?.trim() || 'Jugador';

  return (
    <header className="mb-5 flex items-center gap-4">
      <span
        className="flex size-14 shrink-0 items-center justify-center rounded-full border border-[#8bd9cc]/35 bg-[#8bd9cc]/15 text-2xl font-extrabold text-[#8bd9cc]"
        aria-hidden="true"
      >
        {nombre.charAt(0).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <h1 className="m-0! text-[2.125rem]! leading-[1.2]! font-bold! tracking-[-.02em] [overflow-wrap:anywhere] max-md:text-[1.75rem]!">
          {nombre}
        </h1>
        {alta && <p className="mt-1 mb-0 text-base leading-normal text-menu-copy">Miembro desde {alta}</p>}
      </div>
    </header>
  );
}

export default PerfilHeader;
