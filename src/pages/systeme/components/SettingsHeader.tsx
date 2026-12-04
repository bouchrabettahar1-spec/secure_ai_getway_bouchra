import { formatRelativeUpdate, settingsMockData } from "../mockData/settings";

/* Pas de titre, sous-titre ni bandeau : le fil d'Ariane de l'en-tête indique déjà la page. */
export function SettingsHeader({
  data,
  policyCount,
}: {
  data: typeof settingsMockData.page;
  policyCount: number;
}) {
  return (
    <div className="flex justify-end">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-on-surface-variant">
        <span className="font-semibold text-on-surface">
          {policyCount} {data.policiesLabel}
        </span>
        <span>
          {formatRelativeUpdate(
            data.updatedAt,
            data.updatedPrefix,
            data.updatedSuffix,
          )}
        </span>
      </div>
    </div>
  );
}
