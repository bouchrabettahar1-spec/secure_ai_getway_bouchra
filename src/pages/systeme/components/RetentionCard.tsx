import { useState } from "react";
import { settingsMockData } from "../mockData/settings";
import Icon from "../../../components/common/Icon";
import { FIELD_CLASS, RULE_CLASS, Section } from "./ui";

type RetentionData = typeof settingsMockData.retention;

export function RetentionCard({
  data,
  onDirty,
}: {
  data: RetentionData;
  onDirty: () => void;
}) {
  const [mappingValue, setMappingValue] = useState<number>(data.mappingValue);

  return (
    <Section description={data.description} id="retention" title={data.title}>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-on-surface">
            {data.mappingLabel}
          </label>
          <div className="flex items-center gap-2">
            <input
              aria-label={data.mappingLabel}
              className={`${FIELD_CLASS} font-mono`}
              max={data.mappingMax}
              min={data.mappingMin}
              onChange={(event) => {
                setMappingValue(Number(event.target.value));
                onDirty();
              }}
              type="number"
              value={mappingValue}
            />
            <span className="whitespace-nowrap text-xs text-on-surface-variant">
              {data.mappingUnit}
            </span>
          </div>
          <p className="text-[11px] text-on-surface-variant">{data.mappingHelp}</p>
        </div>
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-on-surface">
            {data.auditLabel}
          </label>
          <div className="flex items-center gap-2">
            <input
              aria-label={data.auditLabel}
              className={`${FIELD_CLASS} font-mono`}
              disabled
              max={data.auditMax}
              min={data.auditMin}
              type="number"
              value={data.auditValue}
            />
            <span className="whitespace-nowrap text-xs text-on-surface-variant">
              {data.auditUnit}
            </span>
          </div>
          <p className="text-[11px] text-on-surface-variant">{data.auditHelp}</p>
        </div>
      </div>
      <p
        className={`flex items-center gap-1.5 border-t pt-4 text-[11px] text-on-surface-variant ${RULE_CLASS}`}
      >
        <Icon name="info" className="text-sm text-primary" />
        {data.info}
      </p>
    </Section>
  );
}
