import { useLocation } from 'react-router-dom';
import { brand, navItems } from './navItems';

// Coque unique pour toutes les pages : transparente (le fond vient du <main>), sans bordure ni ombre.
const SHELL = 'h-16 px-8 flex items-center justify-between shrink-0 z-20';

// Seule pastille de l'en-tête : l'état global de la passerelle, identique sur toutes les pages.
function StatusBadge() {
  return (
    <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#eef2f7] text-emerald-800 border border-white/80 shadow-silk-sm flex items-center gap-1.5">
      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
      Passerelle active &amp; chiffrée
    </span>
  );
}

// Même en-tête partout : fil d'Ariane uniquement, sans titre ni description.
export default function Header() {
  const { pathname } = useLocation();
  const navItem = navItems.find((n) => pathname === n.to || pathname.startsWith(`${n.to}/`));

  return (
    <header className={SHELL}>
      <div className="flex items-center gap-2 text-xs">
        {navItem && (
          <>
            <span className="font-semibold text-slate-500">{brand.name}</span>
            <span className="text-slate-400">/</span>
            <span className="font-bold text-slate-900 text-sm">{navItem.label}</span>
          </>
        )}
      </div>
      <StatusBadge />
    </header>
  );
}
