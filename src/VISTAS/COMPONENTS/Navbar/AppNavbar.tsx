import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IonHeader, IonToolbar, IonIcon } from "@ionic/react";
import {
  flameOutline,
  starOutline,
  logInOutline,
  logOutOutline,
  personOutline,
  chevronForwardOutline,
} from "ionicons/icons";
import { AuthModal } from "../MODALS/AuthModal";
import { StreakProgressModal } from "../MODALS/StreakProgressModal";
import { AnimatedPointsBadge } from "../AnimatedPointsBadge";
import { HintButton } from "../GameHeader/HintButton";
import { useNavbarSession } from "./useNavbarSession";
import type { AppNavbarProps, NavbarView, Usuario } from "./navbar.types";
import "../../MENU/Menu.css";

/** Identidad compartida: marca completa en menú y regreso contextual en las demás pantallas. */
function NavbarIdentity({
  view,
  user,
}: {
  view: NavbarView;
  user: Usuario | null;
}) {
  if (view.kind === "menu")
    return (
      <>
        <a
          href="/"
          className="menu-brand flex shrink-0 items-center gap-2.5 text-[17px] leading-[1.2] font-extrabold text-menu-ink! no-underline max-md:gap-2 max-md:text-[15px]"
          aria-label="ASISTODO, inicio"
        >
          <img
            src="/asistodo-logo.svg"
            alt=""
            width="40"
            height="40"
            className="max-md:size-[34px]"
          />
          <span>
            ASISTODO
            <span className="mt-1 block text-[13px] leading-[1.2] font-normal text-menu-copy max-md:text-xs max-[360px]:hidden">
              Mente en juego
            </span>
          </span>
        </a>
        <div className="flex min-w-0 flex-1 max-md:justify-end">
          {user && (
            <Link
              to="/perfil"
              state={{ from: "/menu" }}
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-[10px] bg-[#99dcd1]! px-3 py-1.5 text-sm leading-tight font-extrabold text-[#172433]! no-underline! transition-colors hover:bg-[#b5e9e0]!"
            >
              <IonIcon icon={personOutline} className="shrink-0 text-lg" aria-hidden="true" />
              <span className="flex flex-col gap-0.5">
                <span className="whitespace-nowrap">Mi perfil</span>
                <span className="hidden max-w-36 truncate text-xs font-semibold text-[#294c46] lg:block">
                  {user.name}
                </span>
              </span>
              <IonIcon icon={chevronForwardOutline} className="shrink-0" aria-hidden="true" />
            </Link>
          )}
        </div>
      </>
    );

  const esPerfil = view.kind === "profile";

  if (esPerfil)
    return (
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={view.onBack}
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border-0 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#294c6b]"
          aria-label="Volver"
          title="Volver"
        >
          <img
            src="/asistodo-logo.svg"
            alt="ASISTODO"
            width="40"
            height="40"
            className="max-md:size-[34px]"
          />
        </button>
        <span className="h-7 w-px shrink-0 bg-[#364454]" aria-hidden="true" />
        <h1 className="m-0! truncate text-[1.375rem]! leading-tight! font-bold! text-menu-ink max-md:text-lg!">
          {view.title}
        </h1>
      </div>
    );

  // El consumidor decide el destino; la navbar no altera por su cuenta el historial.
  return (
    <button
      type="button"
      onClick={view.onBack}
      className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[10px] border-0 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#294c6b]"
      aria-label="Volver al menú principal"
      title="Volver al menú principal"
    >
      <img
        src="/asistodo-logo.svg"
        alt="ASISTODO"
        width="40"
        height="40"
        className="max-md:size-[34px]"
      />
    </button>
  );
}

/** Indicadores y acceso únicos: el menú habilita cambiar sesión; el calendario conserva solo progreso. */
function NavbarAccount({
  showSession,
  user,
  racha,
  points,
  loading,
  onLogin,
  onLogout,
  onOpenStreak,
  onOpenProfile,
}: {
  /** Visibilidad de acceso/salida según el contexto de la pantalla. */
  showSession: boolean;
  /** Usuario sincronizado; null representa al invitado. */
  user: Usuario | null;
  /** Días de racha confirmados por el backend. */
  racha: number;
  /** Saldo real y estado de carga del contexto de economía. */
  points: number;
  loading: boolean;
  /** Callbacks del mismo controlador de sesión en todos los contextos. */
  onLogin: () => void;
  onLogout: () => void;
  /** Abre el detalle de progreso de la racha diaria. */
  onOpenStreak: () => void;
  /** Entrada al perfil; solo existe fuera de la pantalla de juego. */
  onOpenProfile?: () => void;
}) {
  if (!user && !showSession) return null;
  return (
    <div className="navbar-account ml-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-4 max-md:gap-2.5 max-[360px]:gap-1.5">
      {/* Los indicadores solo aparecen con sesión; nunca se simula una racha o saldo de invitado. */}
      {user && (
        <>
          {onOpenProfile && (
            <button
              type="button"
              onClick={onOpenProfile}
              title="Mi perfil"
              aria-label="Abrir mi perfil"
              className="flex size-[46px] shrink-0 cursor-pointer items-center justify-center rounded-[10px] border border-transparent bg-transparent text-menu-ink transition-colors hover:border-[#526176] hover:bg-[#28384b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edd499]"
            >
              <IonIcon icon={personOutline} className="text-xl" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onOpenStreak}
            title="Días de racha"
            aria-label={`${racha} ${racha === 1 ? "día" : "días"} de racha. Ver progreso`}
            className="flex min-h-[46px] cursor-pointer items-center gap-[5px] rounded-[10px] border border-transparent bg-transparent px-1.5 py-2.5 font-[inherit] text-[15px] whitespace-nowrap text-[#edd499] tabular-nums transition-colors hover:border-[#526176] hover:bg-[#28384b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edd499] max-md:text-sm"
          >
            <IonIcon icon={flameOutline} aria-hidden="true" />
            <span>{racha}</span>
            <span className="max-md:hidden"> {racha === 1 ? "día" : "días"}</span>
          </button>
          <span
            title="Puntos acumulados"
            aria-label={
              loading ? "Cargando puntos" : `${points} puntos acumulados`
            }
            className="flex items-center gap-[5px] rounded-[10px] bg-[#28384b] px-3 py-2.5 text-[15px] whitespace-nowrap text-[#edd499] tabular-nums max-[360px]:px-2"
          >
            <IonIcon
              icon={starOutline}
              aria-hidden="true"
              className="text-xl"
            />
            <span>{loading ? "…" : points.toLocaleString("es-AR")}</span>
            <span className="max-md:hidden"> puntos</span>
          </span>
        </>
      )}
      {/* El estado de sesión resuelve etiqueta, icono y acción del mismo botón. */}
      {showSession && (
        <button
          type="button"
          className="menu-nav__session flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#526176] bg-[#263548] px-4 py-2.5 font-[inherit] text-[15px] text-menu-ink hover:bg-[#28384b] max-md:px-2.5"
          onClick={user ? onLogout : onLogin}
          aria-label={user ? "Cerrar sesión" : "Iniciar sesión"}
        >
          <IonIcon
            icon={user ? logOutOutline : logInOutline}
            aria-hidden="true"
          />
          <span>{user ? "Salir" : "Iniciar sesión"}</span>
        </button>
      )}
    </div>
  );
}

/** Única navbar visual: menú, calendario y juego comparten estructura, tema y sesión. */
export default function AppNavbar({ view, onUsuarioChange }: AppNavbarProps) {
  const { session, economy, authOpen, openAuth, closeAuth, login, logout } =
    useNavbarSession(onUsuarioChange);
  const [streakOpen, setStreakOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const menu = view.kind === "menu";
  // El menú tiene su propio enlace al perfil y el calendario tiene un acceso compacto.
  const puedeVerPerfil =
    session.kind === "authenticated" && view.kind === "calendar";
  const abrirPerfil = () =>
    navigate("/perfil", { state: { from: location.pathname } });
  // Cerrar sesión también descarta el detalle de racha para no reabrirlo con otra cuenta.
  const cerrarSesion = () => {
    setStreakOpen(false);
    logout();
  };
  // El perfil lleva el título junto a la marca; calendario y juego reservan el centro para el título.
  const layoutClass = menu
    ? "menu-nav mx-auto flex min-h-[88px] max-w-[1180px] flex-wrap items-center gap-6 px-9 py-4 text-menu-ink max-md:min-h-[78px] max-md:gap-3.5 max-md:px-5 max-md:py-3 max-[360px]:gap-1.5 max-[360px]:px-3"
    : view.kind === "profile"
      ? "menu-nav mx-auto grid min-h-[88px] w-full max-w-[1180px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-9 py-4 text-menu-ink max-md:min-h-[78px] max-md:gap-2 max-md:px-3 max-md:py-3"
      : "menu-nav mx-auto grid min-h-[88px] w-full max-w-[1180px] grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-3 px-9 py-4 text-menu-ink max-md:min-h-[78px] max-md:gap-2 max-md:px-3 max-md:py-3";

  return (
    <>
      {/* Todos los contextos usan la identidad oscura del menú; solo cambian sus contenidos y acciones. */}
      <IonHeader
        data-navbar-context={view.kind}
        data-navbar-session={session.kind}
        className="cognitive-navbar menu-theme border-b border-[#364454] shadow-none"
      >
        <IonToolbar>
          <div className={layoutClass}>
            <NavbarIdentity view={view} user={session.user} />
            {(view.kind === "calendar" || view.kind === "game") && (
              <div className="min-w-0 text-center [overflow-wrap:anywhere]">
                <h1 className="m-0! text-[1.375rem]! leading-tight! font-bold! text-menu-ink max-md:text-lg!">
                  {view.title}
                </h1>
                {view.kind === "game" && (
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {view.details && (
                      <span className="rounded-lg border border-[var(--app-border)] bg-[var(--app-panel)] px-1.5 py-0.5 text-menu-ink">
                        {view.details}
                      </span>
                    )}
                    <AnimatedPointsBadge
                      points={economy.puntos}
                      earned={view.pointsEarned}
                    />
                  </div>
                )}
              </div>
            )}
            {/* Pistas/acciones del juego ocupan el mismo slot que las acciones de cuenta del menú. */}
            {view.kind === "game" ? (
              <div className="flex items-center justify-end gap-2">
                {view.rightAction}
                {view.onHint && (
                  <HintButton
                    onClick={view.onHint}
                    disabled={view.hintDisabled}
                  />
                )}
              </div>
            ) : (
              <NavbarAccount
                showSession={menu || view.kind === "profile"}
                user={session.user}
                racha={economy.racha ?? 0}
                points={economy.puntos}
                loading={economy.isLoading}
                onLogin={openAuth}
                onLogout={cerrarSesion}
                onOpenStreak={() => setStreakOpen(true)}
                onOpenProfile={puedeVerPerfil ? abrirPerfil : undefined}
              />
            )}
          </div>
        </IonToolbar>
      </IonHeader>
      {/* El único modal comparte apertura, cierre, acceso y sincronización con todas las pantallas. */}
      <AuthModal isOpen={authOpen} onClose={closeAuth} onSuccess={login} />
      <StreakProgressModal
        isOpen={streakOpen && session.kind === "authenticated"}
        onClose={() => setStreakOpen(false)}
      />
    </>
  );
}
