import { useEffect, useRef, useState } from 'react';

// Same button as the design; a small menu (csv / pdf) opens on click.
export default function ExportButton({ onExportCsv, onExportPdf, disabled = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const pick = (fn) => () => {
    setOpen(false);
    fn();
  };
  const item =
    'w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-[#eaf0f7] hover:text-brand-600 flex items-center gap-2 transition';

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className={`silk-button-soft px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-brand-600 flex items-center gap-2 shadow-silk-sm border border-white/80 transition ${
          disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
        }`}
      >
        <span className="material-symbols-outlined text-base text-brand-600">download</span>
        Exporter (.csv / .pdf)
      </button>
      {open && (
        <div role="menu" className="absolute right-0 mt-2 w-44 silk-card rounded-xl p-1 z-40">
          <button type="button" role="menuitem" className={item} onClick={pick(onExportCsv)}>
            <span className="material-symbols-outlined text-base text-brand-600">table_view</span>
            Fichier .csv
          </button>
          <button type="button" role="menuitem" className={item} onClick={pick(onExportPdf)}>
            <span className="material-symbols-outlined text-base text-brand-600">picture_as_pdf</span>
            Document .pdf
          </button>
        </div>
      )}
    </div>
  );
}
