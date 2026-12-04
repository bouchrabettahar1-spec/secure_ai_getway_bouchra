import { NavLink } from 'react-router-dom';
import Icon from '../common/Icon';
import { PATHS } from '../common/icons';
import { usePolicies } from '../../store/usePolicies';
import { brand, navItems, user } from './navItems';

// Mesures : Sidebar de passerelle-react (référence), reprises telles quelles.
export default function Sidebar() {
  const activeCount = usePolicies((s) => s.policies.filter((p) => p.enabled).length);

  return (
    <aside
      className="w-72 bg-[#f0f4f9] border-r border-slate-300/60 flex flex-col justify-between shrink-0 z-30 shadow-[4px_0_16px_rgba(166,178,196,0.25)]"
      data-purpose="main-navigation"
    >
      <div className="flex flex-col h-full">
        {/* App Branding */}
        <div className="px-6 py-5 border-b border-slate-200/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-400 flex items-center justify-center text-white shadow-silk-accent">
            <Icon d={PATHS.shield} className="w-5 h-5 drop-shadow-sm" strokeWidth="2" />
          </div>
          <div>
            <span className="text-[10px] font-bold tracking-wider text-brand-600 uppercase block">{brand.eyebrow}</span>
            <h1 className="text-base font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
              {brand.name}
            </h1>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-5 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const layout = item.showPolicyCount ? 'justify-between' : 'gap-3';
            return (
              <NavLink
                key={item.id}
                to={item.to}
                className={({ isActive }) =>
                  isActive
                    ? `flex items-center ${layout} px-3.5 py-2.5 rounded-xl bg-[#e5ebf3] text-brand-700 font-semibold shadow-silk-inset border border-white/60 transition`
                    : `flex items-center ${layout} px-3.5 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-[#eaf0f7] transition-all group`
                }
              >
                {({ isActive }) => {
                  const icon = (
                    <Icon
                      d={PATHS[item.icon]}
                      className={
                        isActive
                          ? 'w-5 h-5 text-brand-600'
                          : 'w-5 h-5 text-slate-500 group-hover:text-brand-600 transition'
                      }
                      strokeWidth={isActive ? '2' : '1.8'}
                    />
                  );
                  const label = <span className={isActive ? 'text-sm' : 'text-sm font-medium'}>{item.label}</span>;

                  if (!item.showPolicyCount) {
                    return (
                      <>
                        {icon}
                        {label}
                      </>
                    );
                  }
                  return (
                    <>
                      <div className="flex items-center gap-3">
                        {icon}
                        {label}
                      </div>
                      <span className="text-[11px] bg-slate-200/90 text-slate-600 font-semibold px-2 py-0.5 rounded-md shadow-silk-sm border border-white/70">
                        {activeCount} actives
                      </span>
                    </>
                  );
                }}
              </NavLink>
            );
          })}
        </nav>

        {/* User Profile Widget */}
        <div className="p-4 border-t border-slate-200/80 bg-[#edf2f8]/70">
          <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#f4f7fb] shadow-silk-sm border border-white/80">
            <div className="relative w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-500 font-bold text-white flex items-center justify-center text-sm shadow-silk-accent">
              {user.initials}
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-slate-800 truncate">{user.name}</h4>
              <p className="text-[11px] text-slate-500 truncate font-medium">{user.role}</p>
            </div>
            <button aria-label="Menu utilisateur" className="text-slate-400 hover:text-slate-700 p-1">
              <Icon d={PATHS.chevronDown} className="w-4 h-4" strokeWidth="2" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
