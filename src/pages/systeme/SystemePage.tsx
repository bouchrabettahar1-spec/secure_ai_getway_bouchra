import { useState } from "react";
import { settingsMockData, type DemoState } from "./mockData/settings";
import { ConfidenceCard } from "./components/ConfidenceCard";
import { LanguagesCard } from "./components/LanguagesCard";
import { MaskingCard } from "./components/MaskingCard";
import { ProvidersCard } from "./components/ProvidersCard";
import { RetentionCard } from "./components/RetentionCard";
import { SettingsHeader } from "./components/SettingsHeader";
import { SectionNav } from "../../components/common/SectionNav";
import { SECTION_GRID, SHEET_CLASS } from "../../components/common/PageSection";
import { SystemStateCard } from "./components/SystemStateCard";
import { UsageCard } from "./components/UsageCard";
import Icon from "../../components/common/Icon";

type PeriodId = keyof typeof settingsMockData.usage.periods;

const NAV_SECTIONS = [
  { id: "fournisseurs", label: settingsMockData.providers.title },
  { id: "confiance", label: settingsMockData.confidence.title },
  { id: "masquage", label: settingsMockData.masking.title },
  { id: "langues", label: settingsMockData.languages.title },
  { id: "retention", label: settingsMockData.retention.title },
  { id: "etat", label: settingsMockData.system.title },
  { id: "usage", label: settingsMockData.usage.title },
];

function getInitialDemoState(): DemoState {
  const requestedState = new URLSearchParams(window.location.search).get("state");
  return settingsMockData.demoStateNames.includes(requestedState as DemoState)
    ? (requestedState as DemoState)
    : "normal";
}

function ServerErrorBanner({
  data,
  onRetry,
}: {
  data: typeof settingsMockData.serverError;
  onRetry: () => void;
}) {
  return (
    <div className="flex w-full items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50/70 px-5 py-4">
      <div className="flex items-center gap-3">
        <Icon name="cloud_off" className="text-2xl text-error" />
        <div>
          <p className="text-sm font-semibold text-error">{data.title}</p>
          <p className="text-xs text-on-surface-variant">{data.description}</p>
        </div>
      </div>
      <button
        className="flex items-center gap-1.5 rounded-xl border border-red-200 bg-white/70 px-4 py-2 text-xs font-semibold text-on-surface transition-colors hover:text-primary"
        onClick={onRetry}
        type="button"
      >
        <Icon name="refresh" className="text-sm" />
        <span>{data.retryLabel}</span>
      </button>
    </div>
  );
}

function SettingsSkeleton() {
  return (
    <>
      {[0, 1, 2].map((row) => (
        <div
          className={SECTION_GRID}
          key={row}
        >
          <div className="flex flex-col gap-2">
            <div className="h-4 w-2/3 animate-pulse rounded-lg bg-surface-container" />
            <div className="h-3 w-full animate-pulse rounded-lg bg-surface-container" />
          </div>
          <div className="flex flex-col gap-3">
            <div className="h-10 w-full max-w-sm animate-pulse rounded-xl bg-surface-container" />
            <div className="h-20 w-full animate-pulse rounded-xl bg-surface-container" />
          </div>
        </div>
      ))}
    </>
  );
}

function SaveBar({
  data,
  onCancel,
  onSave,
}: {
  data: typeof settingsMockData.saveBar;
  onCancel: () => void;
  onSave: () => void;
}) {
  return (
    <aside
      aria-label={data.ariaLabel}
      className="pointer-events-none fixed bottom-6 left-72 right-0 z-30 px-8"
    >
      <div className="silk-card pointer-events-auto mx-auto flex max-w-4xl items-center justify-between gap-4 rounded-xl px-5 py-4">
        <div className="flex items-center gap-3">
          <Icon name="edit_note" className="text-2xl text-primary" />
          <div>
            <p className="text-xs font-semibold text-on-surface">
              {data.title}
            </p>
            <p className="text-[11px] text-on-surface-variant">
              {data.description}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            className="rounded-xl border border-[#d3dbe6] bg-white/70 px-4 py-2 text-xs font-semibold text-on-surface transition-colors hover:text-primary"
            onClick={onCancel}
            type="button"
          >
            {data.cancelLabel}
          </button>
          <button
            className="neo-btn-primary flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-bold text-white transition-all active:scale-[0.98]"
            onClick={onSave}
            type="button"
          >
            <Icon name="save" className="text-sm" />
            <span>{data.saveLabel}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

function SaveToast({
  data,
  onDismiss,
}: {
  data: typeof settingsMockData.saveBar;
  onDismiss: () => void;
}) {
  return (
    <div className="silk-card fixed right-8 top-20 z-50 flex items-center gap-3 rounded-xl px-4 py-3">
      <Icon name="check_circle" className="text-2xl text-emerald-600" />
      <div>
        <p className="text-xs font-semibold text-on-surface">
          {data.toastTitle}
        </p>
        <p className="text-[10px] text-on-surface-variant">
          {data.toastDescription}
        </p>
      </div>
      <button
        aria-label={data.dismissLabel}
        className="ml-2 text-on-surface-variant transition-colors hover:text-on-surface"
        onClick={onDismiss}
        type="button"
      >
        <Icon name="close" className="text-base" />
      </button>
    </div>
  );
}

export default function SystemePage() {
  const initialDemoState = getInitialDemoState();
  const [demoState, setDemoState] = useState<DemoState>(initialDemoState);
  const [isDirty, setIsDirty] = useState(initialDemoState === "unsaved");
  const [showToast, setShowToast] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodId>(
    settingsMockData.usage.defaultPeriodId as PeriodId,
  );
  const policyCount = settingsMockData.activePolicies.filter(
    (policy) => policy.active,
  ).length;

  const markDirty = () => {
    setIsDirty(true);
    setShowToast(false);
  };

  const handleCancel = () => {
    setIsDirty(false);
    setDemoState("normal");
  };

  const handleSave = () => {
    setIsDirty(false);
    setShowToast(true);
  };

  const handleResetUsage = () => {
    setSelectedPeriod(settingsMockData.usage.defaultPeriodId as PeriodId);
    setDemoState("normal");
  };

  return (
    <div className="page-systeme subpixel-antialiased min-h-full font-body text-on-surface">
      <div className="mx-auto w-full max-w-[1320px] px-8 pb-28 pt-2">
        <div className="flex flex-col gap-6">
          {demoState === "server-error" && (
            <ServerErrorBanner
              data={settingsMockData.serverError}
              onRetry={() => setDemoState("normal")}
            />
          )}

          <SettingsHeader data={settingsMockData.page} policyCount={policyCount} />

          <div className="grid grid-cols-1 gap-10 xl:grid-cols-[190px_minmax(0,1fr)]">
            <SectionNav sections={NAV_SECTIONS} />
            <div className={SHEET_CLASS}>
              {demoState === "loading" ? (
                <SettingsSkeleton />
              ) : (
                <>
                  <ProvidersCard
                    data={settingsMockData.providers}
                    onDirty={markDirty}
                  />
                  <ConfidenceCard
                    data={settingsMockData.confidence}
                    initialError={demoState === "validation-error"}
                    onDirty={markDirty}
                  />
                  <MaskingCard
                    data={settingsMockData.masking}
                    onDirty={markDirty}
                  />
                  <LanguagesCard
                    data={settingsMockData.languages}
                    onDirty={markDirty}
                  />
                  <RetentionCard
                    data={settingsMockData.retention}
                    onDirty={markDirty}
                  />
                  <SystemStateCard
                    data={settingsMockData.system}
                    policyCount={policyCount}
                  />
                </>
              )}
              <UsageCard
                data={settingsMockData.usage}
                empty={demoState === "empty-usage"}
                onReset={handleResetUsage}
                onSelectPeriod={setSelectedPeriod}
                selectedPeriod={selectedPeriod}
              />
            </div>
          </div>
        </div>
      </div>

      {isDirty && (
        <SaveBar
          data={settingsMockData.saveBar}
          onCancel={handleCancel}
          onSave={handleSave}
        />
      )}
      {showToast && (
        <SaveToast
          data={settingsMockData.saveBar}
          onDismiss={() => setShowToast(false)}
        />
      )}
    </div>
  );
}
