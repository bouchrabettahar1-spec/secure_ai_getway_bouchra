import Icon from '../../../components/common/Icon';
import { PATHS } from '../../../components/common/icons';

const BADGE_TONES = {
  emerald: 'bg-emerald-100 text-emerald-700 border-emerald-300',
  brand: 'bg-brand-100 text-brand-700 border-brand-300',
};

// Zone de dépôt + liste des fichiers retirables (étape Saisie).
export default function FileUpload({ files, onRemoveFile }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
      <div className="md:col-span-7 rounded-xl border-2 border-dashed border-brand-300/80 bg-gradient-to-b from-[#fbfdff] to-[#edf2f8] p-5 text-center flex flex-col items-center justify-center hover:border-brand-500 transition-all cursor-pointer group">
        <p className="text-xs font-bold text-slate-800">
          Glissez vos fichiers ici ou <span className="text-brand-600 underline">parcourir</span>
        </p>
        <p className="text-[11px] text-slate-500 mt-1">Supporte DOCX, XLSX, PDF, TXT, CSV (jusqu'à 25 Mo / fichier)</p>
        <div className="flex items-center gap-2 mt-3">
          {['DOCX', 'XLSX', 'PDF', 'TXT'].map((ext) => (
            <span
              key={ext}
              className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-white text-slate-600 border border-slate-200"
            >
              {ext}
            </span>
          ))}
        </div>
      </div>

      <div className="md:col-span-5">
        <div className="space-y-2">
          {files.map((file) => (
            <div
              key={file.id}
              className="flex items-center justify-between p-2.5 rounded-xl bg-[#f4f7fb] border border-[#dce3ec]"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-8 h-8 rounded-lg ${BADGE_TONES[file.tone]} flex items-center justify-center font-bold text-[11px] border shrink-0`}
                >
                  {file.badge}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-800 truncate">{file.name}</p>
                  <p className="text-[10px] text-slate-500 font-medium">{file.meta}</p>
                </div>
              </div>
              <button
                aria-label={`Retirer ${file.name}`}
                className="p-1 text-slate-400 hover:text-rose-500 transition"
                onClick={() => onRemoveFile(file.id)}
                type="button"
              >
                <Icon d={PATHS.x} className="w-4 h-4" strokeWidth="2" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
