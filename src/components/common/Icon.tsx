// Composant Icon unique, deux modes :
//  - d="…"    : SVG inline 24×24 (icônes de la Sidebar / passerelle), rendu identique à l'original
//  - name="…" : Material Symbols Outlined (regles, journaux, systeme), même balisage qu'avant
type IconProps = {
  d?: string | string[];
  name?: string;
  className?: string;
  strokeWidth?: string | number;
  fill?: string;
};

export default function Icon({ d, name, className, strokeWidth, fill = 'none' }: IconProps) {
  if (name !== undefined) {
    return (
      <span className={`material-symbols-outlined${className ? ` ${className}` : ''}`} aria-hidden="true">
        {name}
      </span>
    );
  }

  const paths = Array.isArray(d) ? d : [d ?? ''];
  const stroked = fill === 'none';
  return (
    <svg
      className={className}
      fill={fill}
      stroke={stroked ? 'currentColor' : undefined}
      strokeWidth={strokeWidth}
      viewBox="0 0 24 24"
    >
      {paths.map((p) => (
        <path
          key={p}
          d={p}
          strokeLinecap={stroked ? 'round' : undefined}
          strokeLinejoin={stroked ? 'round' : undefined}
        />
      ))}
    </svg>
  );
}
