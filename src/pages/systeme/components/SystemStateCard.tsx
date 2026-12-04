import { settingsMockData } from "../mockData/settings";
import Icon from "../../../components/common/Icon";
import { RULE_CLASS, Section } from "./ui";

type SystemData = typeof settingsMockData.system;

const ROW = `flex items-center justify-between border-b py-3 text-xs ${RULE_CLASS}`;

export function SystemStateCard({
  data,
  policyCount,
}: {
  data: SystemData;
  policyCount: number;
}) {
  return (
    <Section description={data.description} id="etat" title={data.title}>
      <dl className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
        <div className={ROW}>
          <dt className="text-on-surface-variant">{data.serverLabel}</dt>
          <dd className="flex items-center gap-2 font-semibold text-emerald-800">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            {data.serverValue}
          </dd>
        </div>
        <div className={ROW}>
          <dt className="text-on-surface-variant">{data.activePoliciesLabel}</dt>
          <dd className="font-mono font-semibold text-on-surface">
            {policyCount} {data.activeLabel}
          </dd>
        </div>
        <div className={ROW}>
          <dt className="text-on-surface-variant">{data.updateLabel}</dt>
          <dd className="font-semibold text-on-surface">{data.updatedValue}</dd>
        </div>
        <div className={ROW}>
          <dt className="text-on-surface-variant">{data.healthLabel}</dt>
          <dd className="flex items-center gap-1.5 font-mono font-semibold text-primary">
            <Icon name="verified" className="text-sm" />
            {data.healthValue}
          </dd>
        </div>
      </dl>
    </Section>
  );
}
