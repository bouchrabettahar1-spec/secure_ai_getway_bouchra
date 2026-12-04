import { useRef } from 'react';
import Step1 from './steps/Step1.jsx';
import Step2 from './steps/Step2.jsx';
import Step3 from './steps/Step3.jsx';
import Step4 from './steps/Step4.jsx';
import Step5 from './steps/Step5.jsx';
import StepRevision from './steps/StepRevision.jsx';

// Les six panneaux restent montés (seul `hidden` bascule) pour que les champs non contrôlés
// (cases à cocher de l'étape 2) gardent leur état.
export default function WizardPanels({
  containerRef,
  currentStep,
  onGoToStep,
  files,
  onRemoveFile,
  rulesFile,
  onRemoveRulesFile,
  onOpenDrawer,
  prompt,
  onPromptChange,
  sensitivity,
  onToggleEntity,
  sensitiveCount,
}) {
  // Sens de l'animation : mémorisé au changement d'étape seulement, pour ne pas la rejouer à chaque rendu.
  const lastStep = useRef(currentStep);
  const dirRef = useRef('next');
  if (lastStep.current !== currentStep) {
    dirRef.current = currentStep > lastStep.current ? 'next' : 'prev';
    lastStep.current = currentStep;
  }
  const dir = dirRef.current;
  const panelCls = (n) => `wizard-panel${currentStep === n ? '' : ' hidden'} space-y-6`;

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden px-6 xl:px-8 pt-4 pb-8 space-y-6" ref={containerRef}>
      <div className={panelCls(1)} data-dir={dir}>
        <Step1
          files={files}
          onAnalyzePrompt={() => onGoToStep(2)}
          onPromptChange={onPromptChange}
          onRemoveFile={onRemoveFile}
          prompt={prompt}
        />
      </div>
      <div className={panelCls(2)} data-dir={dir}>
        <Step2
          onContinue={() => onGoToStep(3)}
          onRemoveRulesFile={onRemoveRulesFile}
          onToggleEntity={onToggleEntity}
          rulesFile={rulesFile}
          sensitivity={sensitivity}
        />
      </div>
      <div className={panelCls(3)} data-dir={dir}>
        <Step3
          files={files}
          onContinue={() => onGoToStep(4)}
          onToggleEntity={onToggleEntity}
          sensitivity={sensitivity}
        />
      </div>
      <div className={panelCls(4)} data-dir={dir}>
        <StepRevision
          files={files}
          onApprove={() => onGoToStep(5)}
          onReject={() => onGoToStep(3)}
          sensitiveCount={sensitiveCount}
        />
      </div>
      <div className={panelCls(5)} data-dir={dir}>
        <Step4 files={files} onOpenDrawer={onOpenDrawer} onRemoveFile={onRemoveFile} />
      </div>
      <div className={panelCls(6)} data-dir={dir}>
        <Step5 />
      </div>
    </div>
  );
}
