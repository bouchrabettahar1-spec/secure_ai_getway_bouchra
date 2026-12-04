import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { usePolicies } from '../../store/usePolicies';
import Header from './Header';
import Sidebar from './Sidebar';

// Ordre de la navigation : sert à choisir le sens du glissement (vers l'avant = depuis la droite).
const NAV_ORDER = ['/passerelle', '/regles', '/journaux', '/systeme'];
const navIndex = (path: string) => NAV_ORDER.findIndex((p) => path.startsWith(p));

// Shell unique : <aside> et <main> sont enfants flex directs du <body> (#root = display: contents).
export default function Layout() {
  const load = usePolicies((s) => s.load);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const lastPath = useRef(pathname);

  // Le badge « actives » de la Sidebar lit le store : on le charge ici, pas dans /regles.
  useEffect(() => {
    load();
  }, [load]);

  // Retour en haut à chaque changement de page.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  // Glissement latéral en cascade des cartes à l'arrivée sur une page (Passerelle a le sien, par étape).
  useLayoutEffect(() => {
    const from = lastPath.current;
    lastPath.current = pathname;
    const root = scrollRef.current;
    if (!root || pathname.startsWith('/passerelle')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dir = navIndex(pathname) >= navIndex(from) ? 1 : -1;
    const cards = Array.from(root.querySelectorAll<HTMLElement>('.silk-card')).filter(
      (el) => !el.parentElement?.closest('.silk-card'),
    );
    cards.forEach((el, i) => {
      el.style.setProperty('--slide-from', `${32 * dir}px`);
      el.style.animationDelay = `${Math.min(i, 5) * 70}ms`;
      el.classList.add('card-slide-in');
      el.addEventListener(
        'animationend',
        () => {
          el.classList.remove('card-slide-in');
          el.style.removeProperty('animation-delay');
          el.style.removeProperty('--slide-from');
        },
        { once: true },
      );
    });
  }, [pathname]);

  return (
    <>
      <Sidebar />
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#eef2f7]">
        <Header />
        <div ref={scrollRef} className="flex-1 min-h-0 flex flex-col overflow-y-auto overflow-x-hidden">
          <Outlet />
        </div>
      </main>
    </>
  );
}
