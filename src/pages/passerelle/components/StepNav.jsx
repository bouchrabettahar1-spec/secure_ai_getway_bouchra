import { steps, getStepStatus } from '../data/mock.js';
import { navItemClass } from '../../../components/common/SectionNav';

// Liste simple, même aspect que les autres pages. Le statut se lit sur la couleur du titre :
// vert = étape franchie, rouge = problème, bleu = étape en cours, gris = à venir.
const TONES = {
  done: '!border-emerald-500 !text-emerald-700',
  error: '!border-rose-500 !text-rose-700',
  current: '',
  todo: '',
};

export default function StepNav({ currentStep, onGoToStep }) {
  return (
    <nav aria-label="Étapes" className="hidden xl:block w-52 2xl:w-56 shrink-0 pl-8 pr-2 pt-4">
      <ul className="flex flex-col">
        {steps.map((step) => {
          const status = getStepStatus(step, currentStep);
          return (
            <li key={step.index}>
              <button
                aria-current={status === 'current' || status === 'error' ? 'step' : undefined}
                className={`${navItemClass(status === 'current')} ${TONES[status]} ${
                  step.index === currentStep ? 'font-bold' : ''
                } flex items-center justify-between gap-2`}
                onClick={() => onGoToStep(step.index)}
                title={step.title}
                type="button"
              >
                <span className="whitespace-nowrap">{step.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
