import { useState } from "react";
import { settingsMockData } from "../mockData/settings";
import Icon from "../../../components/common/Icon";
import {
  DIVIDE_CLASS,
  FIELD_CLASS,
  Pill,
  RULE_CLASS,
  Section,
  SelectChevron,
  Toggle,
} from "./ui";

type ProviderData = typeof settingsMockData.providers;

export function ProvidersCard({
  data,
  onDirty,
}: {
  data: ProviderData;
  onDirty: () => void;
}) {
  const [defaultProvider, setDefaultProvider] = useState<string>(
    data.defaultProviderId,
  );
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(data.list.map((provider) => [provider.id, provider.enabled])),
  );
  const [models, setModels] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      data.list.map((provider) => [provider.id, provider.selectedModel]),
    ),
  );
  const configuredCount = data.list.filter((provider) => provider.configured).length;

  return (
    <Section
      aside={
        <Pill>
          {configuredCount} {data.configuredLabel}
        </Pill>
      }
      description={data.description}
      id="fournisseurs"
      title={data.title}
    >
      <div className="flex max-w-sm flex-col gap-1.5">
        <label
          className="text-xs font-semibold text-on-surface"
          htmlFor="default-provider-select"
        >
          {data.defaultProviderLabel}
        </label>
        <div className="relative">
          <select
            className={`${FIELD_CLASS} cursor-pointer appearance-none pr-9`}
            id="default-provider-select"
            onChange={(event) => {
              setDefaultProvider(event.target.value);
              onDirty();
            }}
            value={defaultProvider}
          >
            {data.defaultOptions.map((option) => (
              <option
                disabled={"disabled" in option && option.disabled}
                key={option.id}
                value={option.id}
              >
                {option.label}
              </option>
            ))}
          </select>
          <SelectChevron />
        </div>
        <p className="mt-1 flex items-center gap-1.5 text-[11px] text-on-surface-variant">
          <Icon name="lock" className="text-sm text-primary" />
          {data.apiNote}
        </p>
      </div>

      <div className={`flex flex-col border-t ${RULE_CLASS} ${DIVIDE_CLASS}`}>
        {data.list.map((provider) => (
          <div
            className={`provider-row flex flex-col gap-3 py-4 last:pb-0 ${
              provider.configured ? "" : "opacity-80"
            }`}
            key={provider.id}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    provider.configured ? "bg-emerald-500" : "bg-outline"
                  }`}
                />
                <span className="text-xs font-semibold text-on-surface">
                  {provider.name}
                </span>
                <Pill tone={provider.configured ? "success" : "neutral"}>
                  {provider.configured
                    ? data.connectedStatus
                    : data.missingStatus}
                </Pill>
              </div>
              <Toggle
                checked={enabled[provider.id]}
                label={provider.name}
                onChange={(checked) => {
                  setEnabled((current) => ({ ...current, [provider.id]: checked }));
                  onDirty();
                }}
              />
            </div>
            <div className="grid grid-cols-1 items-center gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto]">
              <div className="relative max-w-sm">
                <select
                  aria-label={provider.name}
                  className={`${FIELD_CLASS} appearance-none pr-9 ${
                    provider.configured ? "" : "cursor-not-allowed"
                  }`}
                  disabled={!provider.configured}
                  onChange={(event) => {
                    setModels((current) => ({
                      ...current,
                      [provider.id]: event.target.value,
                    }));
                    onDirty();
                  }}
                  value={models[provider.id]}
                >
                  {provider.modelOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <SelectChevron />
              </div>
              <button
                className="flex cursor-not-allowed items-center gap-1.5 justify-self-start rounded-xl border border-[#d3dbe6] px-3 py-2 text-[11px] font-medium text-on-surface-variant opacity-60 sm:justify-self-end"
                disabled
                type="button"
              >
                {provider.configured && (
                  <Icon name="network_check" className="text-sm" />
                )}
                <span>
                  {provider.configured ? data.testerLabel : data.missingTesterLabel}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
