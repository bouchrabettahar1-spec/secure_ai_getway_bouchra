import { useCallback, useEffect, useRef, useState } from 'react';
import Stepper from './components/Stepper.jsx';
import StepNav from './components/StepNav.jsx';
import WizardPanels from './components/WizardPanels.jsx';
import ErrorDrawer from './components/ErrorDrawer.jsx';
import { INITIAL_STEP, TOTAL_STEPS, entities, initialFiles, promptSegments, rulesFile as initialRulesFile } from './data/mock.js';

// Texte brut du prompt d'exemple (les entités sont réinjectées telles quelles).
const byId = Object.fromEntries(entities.map((e) => [e.id, e]));
const DEFAULT_PROMPT = promptSegments
  .map((seg) => (seg.type === 'br' ? '\n' : seg.type === 'text' ? seg.value : byId[seg.id].value))
  .join('');

// Contenu de l'ancienne App.jsx : Sidebar, Header et <main> sont désormais fournis par <Layout/>.
// LogsModal n'est plus monté : « Journaux & Audits » est un NavLink vers /journaux.
export default function PasserellePage() {
  const [currentStep, setCurrentStep] = useState(INITIAL_STEP);
  const [files, setFiles] = useState(initialFiles);
  const [rulesFile, setRulesFile] = useState(initialRulesFile);
  const [sensitivity, setSensitivity] = useState(() =>
    Object.fromEntries(entities.map((e) => [e.id, e.sensitive]))
  );
  const [prompt, setPrompt] = useState(DEFAULT_PROMPT);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const panelsRef = useRef(null);

  const goToStep = useCallback((n) => {
    if (n < 1 || n > TOTAL_STEPS) return;
    setCurrentStep(n);
  }, []);

  // Reset scroll of the middle container whenever the step changes.
  useEffect(() => {
    if (panelsRef.current) panelsRef.current.scrollTop = 0;
  }, [currentStep]);

  const removeFile = (id) => setFiles((prev) => prev.filter((f) => f.id !== id));
  const toggleEntity = (id) => setSensitivity((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      <div className="page-passerelle flex-1 flex overflow-hidden">
        <section className="flex-1 flex flex-col h-full min-w-0 overflow-hidden" data-purpose="central-workspace">
          {/* Sous xl : stepper horizontal. À partir de xl : liste latérale, comme Règles et Système. */}
          <div className="xl:hidden">
            <Stepper currentStep={currentStep} onGoToStep={goToStep} />
          </div>
          <div className="flex-1 flex min-h-0">
            <StepNav currentStep={currentStep} onGoToStep={goToStep} />
            <div className="flex-1 flex flex-col min-w-0 min-h-0">
              <WizardPanels
                containerRef={panelsRef}
                currentStep={currentStep}
                files={files}
                onGoToStep={goToStep}
                onOpenDrawer={() => setDrawerOpen(true)}
                onPromptChange={setPrompt}
                onRemoveFile={removeFile}
                onRemoveRulesFile={() => setRulesFile(null)}
                onToggleEntity={toggleEntity}
                prompt={prompt}
                rulesFile={rulesFile}
                sensitiveCount={entities.filter((e) => e.classifiable && sensitivity[e.id]).length}
                sensitivity={sensitivity}
              />
            </div>
          </div>
        </section>
      </div>

      <ErrorDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
