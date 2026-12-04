// Loading / error helpers built from the existing Silk styles.

export const SkeletonBar = ({ className = '' }) => (
  <div className={`animate-pulse rounded-full bg-[#e5ebf3] shadow-silk-inset-sm ${className}`} />
);

export function ErrorState({ message = 'Impossible de charger les données.', onRetry, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center gap-3 text-center py-6 ${className}`} role="alert">
      <span className="material-symbols-outlined text-2xl text-rose-500">error</span>
      <p className="text-xs font-semibold text-slate-600">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="silk-button-soft px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-brand-600 flex items-center gap-2 cursor-pointer shadow-silk-sm border border-white/80 transition"
      >
        <span className="material-symbols-outlined text-base text-brand-600">refresh</span>
        Réessayer
      </button>
    </div>
  );
}
