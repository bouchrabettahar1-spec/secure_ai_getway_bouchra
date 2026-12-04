import { useState } from "react";
import { settingsMockData } from "../mockData/settings";
import { DIVIDE_CLASS, Pill, Section, Toggle } from "./ui";

type LanguagesData = typeof settingsMockData.languages;

export function LanguagesCard({
  data,
  onDirty,
}: {
  data: LanguagesData;
  onDirty: () => void;
}) {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(data.items.map((item) => [item.id, item.active])),
  );
  const activeCount = data.items.filter((item) => enabled[item.id]).length;

  return (
    <Section
      aside={
        <Pill>
          {activeCount} {data.activeLabel}
        </Pill>
      }
      description={data.description}
      id="langues"
      title={data.title}
    >
      <div className={`flex flex-col ${DIVIDE_CLASS}`}>
        {data.items.map((item) => (
          <div
            className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
            key={item.id}
          >
            <div className="min-w-0">
              <span className="block text-xs font-semibold text-on-surface">
                {item.name}
              </span>
              <span className="text-[11px] text-on-surface-variant">
                {item.description}
              </span>
            </div>
            <div className="ml-3">
              <Toggle
                checked={enabled[item.id]}
                disabled={"disabled" in item && item.disabled}
                label={item.name}
                onChange={(checked) => {
                  setEnabled((current) => ({
                    ...current,
                    [item.id]: checked,
                  }));
                  onDirty();
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
