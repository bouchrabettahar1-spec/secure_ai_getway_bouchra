import { steps, getStepStatus } from '../data/mock.js';

const TONES = {
  done: 'text-emerald-700',
  error: 'text-rose-700',
  current: 'text-brand-700',
  todo: 'text-slate-500',
};

// Version compacte (< xl) : même logique de couleur que la liste latérale.
export default function Stepper({ currentStep, onGoToStep }) {
  return (
    <div className="px-8 pt-4 pb-3 shrink-0 z-10">
      <div className="silk-card w-full rounded-2xl px-4 py-3 flex items-center justify-between gap-1 flex-wrap select-none" data-purpose="stepper-nav">
        {steps.map((step) => {
          const status = getStepStatus(step, currentStep);
          return (
            <button
              aria-current={step.index === currentStep ? 'step' : undefined}
              className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs transition-colors hover:bg-white/70 ${TONES[status]} ${
                step.index === currentStep ? 'font-extrabold' : 'font-semibold'
              }`}
              key={step.index}
              onClick={() => onGoToStep(step.index)}
              title={step.title}
              type="button"
            >
              <span>{step.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
