import {
  formatNumber,
  getPeriodDelta,
  getUsageTotals,
  settingsMockData,
  type UsageRow,
} from "../mockData/settings";
import Icon from "../../../components/common/Icon";
import { RULE_CLASS, Section } from "./ui";

type UsageData = typeof settingsMockData.usage;
type PeriodId = keyof UsageData["periods"];

function formatMillions(value: number, suffix: string, scale: number) {
  const millions = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 2,
  }).format(value / scale);
  return `${millions}${suffix}`;
}

function sumTokens(row: UsageRow) {
  return row.inputTokens + row.outputTokens;
}

export function UsageCard({
  data,
  selectedPeriod,
  onSelectPeriod,
  empty,
  onReset,
}: {
  data: UsageData;
  selectedPeriod: PeriodId;
  onSelectPeriod: (period: PeriodId) => void;
  empty: boolean;
  onReset: () => void;
}) {
  const period = data.periods[selectedPeriod];
  const rows = period.current;
  const totals = getUsageTotals(rows);
  const delta = getPeriodDelta(rows, period.previous);
  const maximumTokenCount = Math.max(
    ...rows.flatMap((row) => [row.inputTokens, row.outputTokens]),
  );
  const deltaLabel = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  }).format(Math.abs(delta));
  const positiveDelta = delta >= 0;

  return (
    <Section
      aside={
        <div className="period-selector flex flex-wrap gap-1">
          {data.periodOptions.map((option) => (
            <button
              aria-pressed={selectedPeriod === option.id}
              className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${
                selectedPeriod === option.id
                  ? "bg-primary font-semibold text-white"
                  : "font-medium text-on-surface-variant hover:bg-indigo-50 hover:text-primary"
              }`}
              key={option.id}
              onClick={() => onSelectPeriod(option.id as PeriodId)}
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      }
      description={data.description}
      id="usage"
      title={data.title}
    >
      {empty ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
          <Icon
            name={data.emptyIcon}
            className="text-5xl text-on-surface-variant/70"
          />
          <div>
            <p className="text-sm font-semibold text-on-surface">
              {data.emptyTitle}
            </p>
            <p className="mt-0.5 max-w-sm text-xs text-on-surface-variant">
              {data.emptyDescription}
            </p>
          </div>
          <button
            className="neo-btn-primary mt-2 rounded-xl px-4 py-2 text-xs font-bold text-white transition-all active:scale-[0.98]"
            onClick={onReset}
            type="button"
          >
            {data.emptyResetLabel}
          </button>
        </div>
      ) : (
        <>
          <div
            className={`grid grid-cols-1 gap-y-5 border-b pb-6 sm:grid-cols-3 sm:divide-x sm:divide-[#dce3ec] ${RULE_CLASS}`}
          >
            <div className="flex flex-col gap-1 sm:pr-6">
              <span className="text-xs font-medium text-on-surface-variant">
                {data.requestLabel}
              </span>
              <span className="font-headline text-2xl font-semibold tracking-tight text-on-surface">
                {formatNumber(totals.requests)}
              </span>
              <span
                className={`mt-1 flex items-center gap-1 text-[11px] ${
                  positiveDelta ? "text-emerald-700" : "text-error"
                }`}
              >
                <Icon
                  name={positiveDelta ? "trending_up" : "trending_down"}
                  className="text-xs"
                />
                {positiveDelta ? "+" : "−"}
                {deltaLabel}% {data.deltaSuffix}
              </span>
            </div>
            <div className="flex flex-col gap-1 sm:px-6">
              <span className="text-xs font-medium text-on-surface-variant">
                {data.inputLabel}
              </span>
              <span className="font-headline text-2xl font-semibold tracking-tight text-primary">
                {formatNumber(totals.inputTokens)}
              </span>
              <span className="text-[11px] text-on-surface-variant">
                {data.inputDescription}
              </span>
            </div>
            <div className="flex flex-col gap-1 sm:pl-6">
              <span className="text-xs font-medium text-on-surface-variant">
                {data.outputLabel}
              </span>
              <span className="font-headline text-2xl font-semibold tracking-tight text-teal-700">
                {formatNumber(totals.outputTokens)}
              </span>
              <span className="text-[11px] text-on-surface-variant">
                {data.outputDescription}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="font-semibold text-on-surface">
                {data.chartTitle}
              </span>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-primary" />
                  <span className="text-[11px] text-on-surface-variant">
                    {data.chartInputLegend}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-teal-500" />
                  <span className="text-[11px] text-on-surface-variant">
                    {data.chartOutputLegend}
                  </span>
                </div>
              </div>
            </div>
            <div
              className={`flex h-48 w-full items-end justify-between border-b px-4 pt-6 ${RULE_CLASS}`}
            >
              {rows.map((row) => (
                <div
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                  key={row.model}
                >
                  <div className="flex h-36 items-end gap-1.5">
                    <div
                      className="group relative w-7 rounded-t-lg bg-primary transition-all duration-300"
                      style={{
                        height: `${
                          (row.inputTokens / maximumTokenCount) *
                          data.chartMaxHeightPercent
                        }%`,
                      }}
                    >
                      <span className="absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white group-hover:block">
                        {formatMillions(
                          row.inputTokens,
                          data.chartMillionSuffix,
                          data.millionTokenScale,
                        )}
                      </span>
                    </div>
                    <div
                      className="group relative w-7 rounded-t-lg bg-teal-500 transition-all duration-300"
                      style={{
                        height: `${
                          (row.outputTokens / maximumTokenCount) *
                          data.chartMaxHeightPercent
                        }%`,
                      }}
                    >
                      <span className="absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white group-hover:block">
                        {formatMillions(
                          row.outputTokens,
                          data.chartMillionSuffix,
                          data.millionTokenScale,
                        )}
                      </span>
                    </div>
                  </div>
                  <span className="pb-2 text-[11px] font-semibold text-on-surface">
                    {row.model}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="usage-table w-full text-left text-xs">
              <thead>
                <tr
                  className={`border-b font-medium text-on-surface-variant ${RULE_CLASS}`}
                >
                  {data.tableHeaders.map((header, index) => (
                    <th
                      className={`px-3 py-2.5 ${index > 1 ? "text-right" : ""}`}
                      key={header}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e4eaf1]">
                {rows.map((row) => (
                  <tr
                    className="transition-colors hover:bg-white/50"
                    key={row.model}
                  >
                    <td className="px-3 py-3 font-semibold text-on-surface">
                      {row.provider}
                    </td>
                    <td className="px-3 py-3 text-on-surface">{row.model}</td>
                    <td className="px-3 py-3 text-right font-mono">
                      {formatNumber(row.requests)}
                    </td>
                    <td className="px-3 py-3 text-right font-mono text-primary">
                      {formatNumber(row.inputTokens)}
                    </td>
                    <td className="px-3 py-3 text-right font-mono text-teal-700">
                      {formatNumber(row.outputTokens)}
                    </td>
                    <td className="px-3 py-3 text-right font-mono font-semibold">
                      {formatNumber(sumTokens(row))}
                    </td>
                  </tr>
                ))}
                <tr className="bg-indigo-50/60 font-semibold text-on-surface">
                  <td className="px-3 py-3">{data.totalRowLabel}</td>
                  <td className="px-3 py-3 font-normal text-on-surface-variant">
                    {rows.length} {data.modelCountSuffix}
                  </td>
                  <td className="px-3 py-3 text-right font-mono">
                    {formatNumber(totals.requests)}
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-primary">
                    {formatNumber(totals.inputTokens)}
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-teal-700">
                    {formatNumber(totals.outputTokens)}
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-on-surface">
                    {formatNumber(totals.inputTokens + totals.outputTokens)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] italic text-on-surface-variant">
            {data.footnote}
          </p>
        </>
      )}
    </Section>
  );
}
