/** Chapter label: index + title, set as a restrained uppercase line. */
export function Kicker({ index, children, className = '' }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-4 ${className}`} data-reveal>
      {index && <span className="num opacity-80">{index}</span>}
      {index && <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />}
      <span>{children}</span>
    </p>
  );
}
