import type { ReactNode } from "react";

/* Feuille unique (un seul niveau de relief) : les sections s'y empilent,
   séparées par des filets. Partagée par Système et Journaux. */
export const SHEET_CLASS =
  "silk-card divide-y divide-[#dce3ec] rounded-2xl px-8";

/* Le <aside> principal occupe déjà 288 px : la mise en colonnes titre | contenu
   n'intervient qu'à partir de 2xl, en dessous le titre passe au-dessus. */
export const SECTION_GRID =
  "grid grid-cols-1 gap-x-12 gap-y-5 py-8 first:pt-6 last:pb-6 2xl:grid-cols-[230px_minmax(0,1fr)]";

export function Section({
  id,
  title,
  description,
  aside,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className={`scroll-mt-6 ${SECTION_GRID}`} id={id}>
      <div className="flex flex-col items-start gap-3">
        <div>
          <h2 className="text-sm font-bold text-on-surface">{title}</h2>
          {description && (
            <p className="mt-1 text-xs leading-relaxed text-on-surface-variant">
              {description}
            </p>
          )}
        </div>
        {aside}
      </div>
      <div className="flex min-w-0 flex-col gap-6">{children}</div>
    </section>
  );
}
