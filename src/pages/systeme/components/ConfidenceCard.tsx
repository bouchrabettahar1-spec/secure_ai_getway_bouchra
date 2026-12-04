import { useState } from "react";
import { settingsMockData } from "../mockData/settings";
import Icon from "../../../components/common/Icon";
import { FIELD_CLASS, Pill, RULE_CLASS, Section } from "./ui";

type ConfidenceData = typeof settingsMockData.confidence;

export function ConfidenceCard({
  data,
  initialError,
  onDirty,
}: {
  data: ConfidenceData;
  initialError: boolean;
  onDirty: () => void;
}) {
  const [autoMask, setAutoMask] = useState<number>(data.automaticDefault);
  const [reviewLow, setReviewLow] = useState<number>(
    initialError ? data.validationLow : data.lowDefault,
  );
  const [reviewHigh, setReviewHigh] = useState<number>(
    initialError ? data.validationHigh : data.highDefault,
  );

  return (
    <Section description={data.description} id="confiance" title={data.title}>
      {initialError && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50/70 px-4 py-3 text-error">
          <Icon name="error" className="mt-0.5 flex-shrink-0 text-lg" />
          <div>
            <p className="text-xs font-semibold">{data.validationTitle}</p>
            <p className="text-[11px] text-error/90">{data.validationMessage}</p>
          </div>
        </div>
      )}

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-on-surface">
            {data.automaticLabel}
          </span>
          <Pill mono>{autoMask}%</Pill>
        </div>
        <div className="flex items-center gap-3">
          <input
            aria-label={data.automaticLabel}
            className="h-5 w-full cursor-pointer accent-indigo-500"
            max={data.automaticMax}
            min={data.automaticMin}
            onChange={(event) => {
              setAutoMask(Number(event.target.value));
              onDirty();
            }}
            type="range"
            value={autoMask}
          />
          <input
            aria-label={data.automaticLabel}
            className={`threshold-input ${FIELD_CLASS} !w-16 text-center font-mono`}
            max={data.automaticMax}
            min={data.automaticMin}
            onChange={(event) => {
              setAutoMask(Number(event.target.value));
              onDirty();
            }}
            type="number"
            value={autoMask}
          />
        </div>
        <p className="text-[11px] text-on-surface-variant">{data.automaticHelp}</p>
      </div>

      <div className={`space-y-2 border-t pt-6 ${RULE_CLASS}`}>
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-on-surface">{data.reviewLabel}</span>
          <div className="flex items-center gap-2">
            <Pill mono tone="violet">
              {reviewLow}%
            </Pill>
            <span className="text-[11px] text-on-surface-variant">à</span>
            <Pill mono>{reviewHigh}%</Pill>
          </div>
        </div>
        <div className="grid max-w-md grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-[11px] text-on-surface-variant">
              {data.lowLabel}
            </label>
            <input
              className={`threshold-input ${FIELD_CLASS} font-mono`}
              max={data.lowMax}
              min={data.lowMin}
              onChange={(event) => {
                setReviewLow(Number(event.target.value));
                onDirty();
              }}
              type="number"
              value={reviewLow}
            />
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-on-surface-variant">
              {data.highLabel}
            </label>
            <input
              className={`threshold-input ${FIELD_CLASS} font-mono`}
              max={data.highMax}
              min={data.highMin}
              onChange={(event) => {
                setReviewHigh(Number(event.target.value));
                onDirty();
              }}
              type="number"
              value={reviewHigh}
            />
          </div>
        </div>
        <p className="text-[11px] text-on-surface-variant">{data.reviewHelp}</p>
      </div>

      <div className={`space-y-2 border-t pt-6 ${RULE_CLASS}`}>
        <span className="block text-xs font-semibold text-on-surface">
          {data.languageThresholdsLabel}
        </span>
        <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
          {data.languageThresholds.map((item) => (
            <div
              className={`flex items-center justify-between border-b py-2 text-xs ${RULE_CLASS}`}
              key={item.language}
            >
              <span className="font-medium text-on-surface">{item.language}</span>
              <div className="flex items-center gap-1.5">
                <input
                  aria-label={item.language}
                  className={`threshold-input ${FIELD_CLASS} !w-16 text-center font-mono`}
                  disabled
                  type="number"
                  value={item.value}
                />
                <span className="text-[11px] text-on-surface-variant">%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
