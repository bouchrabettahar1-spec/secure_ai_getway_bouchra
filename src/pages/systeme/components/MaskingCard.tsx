import { useState } from "react";
import { settingsMockData } from "../mockData/settings";
import { DIVIDE_CLASS, RULE_CLASS, Section, Toggle } from "./ui";

type MaskingData = typeof settingsMockData.masking;

export function MaskingCard({
  data,
  onDirty,
}: {
  data: MaskingData;
  onDirty: () => void;
}) {
  const [selected, setSelected] = useState<string>(data.defaultOption);
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(data.behaviors.map((item) => [item.id, item.enabled])),
  );

  return (
    <Section description={data.description} id="masquage" title={data.title}>
      <div className="space-y-1">
        <span className="block pb-1 text-xs font-semibold text-on-surface">
          {data.substitutionLabel}
        </span>
        <div className={`flex flex-col ${DIVIDE_CLASS}`}>
          {data.options.map((option) => (
            <label
              className={`flex items-start gap-3 py-3 ${
                option.disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
              }`}
              key={option.id}
            >
              <input
                checked={selected === option.id}
                className="mt-0.5 accent-indigo-500"
                disabled={option.disabled}
                name="substitution_type"
                onChange={() => {
                  setSelected(option.id);
                  onDirty();
                }}
                type="radio"
                value={option.id}
              />
              <div className="text-xs">
                <span className="block font-semibold text-on-surface">
                  {option.label}
                </span>
                <span className="text-[11px] text-on-surface-variant">
                  {option.description}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>
      <div className={`flex flex-col border-t ${RULE_CLASS} ${DIVIDE_CLASS}`}>
        {data.behaviors.map((behavior) => (
          <div
            className="flex items-center justify-between py-3.5 last:pb-0"
            key={behavior.id}
          >
            <div className="pr-3">
              <span className="block text-xs font-semibold text-on-surface">
                {behavior.label}
              </span>
              <span className="text-[11px] text-on-surface-variant">
                {behavior.description}
              </span>
            </div>
            <Toggle
              checked={enabled[behavior.id]}
              disabled={"disabled" in behavior && behavior.disabled}
              label={behavior.label}
              onChange={(checked) => {
                setEnabled((current) => ({
                  ...current,
                  [behavior.id]: checked,
                }));
                onDirty();
              }}
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
