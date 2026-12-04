import type { ReactNode } from "react";
import Icon from "../../../components/common/Icon";

export { Section } from "../../../components/common/PageSection";

/* Principe : un seul niveau de relief (la feuille, `silk-card`). Dans la feuille,
   chaque section = titre à gauche, réglages à droite, séparées par des filets.
   Aucun encadré dans un encadré, aucune icône dans un cadre. */
export const RULE_CLASS = "border-[#dce3ec]";
export const DIVIDE_CLASS = "divide-y divide-[#dce3ec]";

export const FIELD_CLASS =
  "w-full rounded-xl border border-[#d3dbe6] bg-white/70 px-3 py-2 text-xs text-on-surface transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 disabled:cursor-not-allowed disabled:border-[#e1e7ef] disabled:bg-transparent disabled:text-on-surface-variant";

const PILL_TONES = {
  primary: "bg-indigo-50 text-indigo-700",
  violet: "bg-violet-50 text-violet-700",
  success: "bg-emerald-50 text-emerald-700",
  neutral: "bg-slate-200/70 text-slate-600",
} as const;

export function Pill({
  children,
  tone = "primary",
  mono = false,
}: {
  children: ReactNode;
  tone?: keyof typeof PILL_TONES;
  mono?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
        mono ? "font-mono" : ""
      } ${PILL_TONES[tone]}`}
    >
      {children}
    </span>
  );
}

export function Toggle({
  checked,
  onChange,
  disabled = false,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <label
      className={`relative inline-flex flex-shrink-0 items-center ${
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      }`}
    >
      <input
        aria-label={label}
        checked={checked}
        className="peer sr-only"
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        type="checkbox"
      />
      <span className="relative h-5 w-9 rounded-full bg-slate-300 transition-colors after:absolute after:left-[2px] after:top-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:shadow-sm after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40" />
    </label>
  );
}

export function SelectChevron() {
  return (
    <Icon
      name="expand_more"
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-base text-on-surface-variant"
    />
  );
}
