type Props = { className?: string; size?: number };

/** Four-point sparkle */
export function Sparkle({ className, size = 24 }: Props) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="currentColor" />
    </svg>
  );
}

/** Five-petal flower used as the timeline marker */
export function Flower({ className, size = 28 }: Props) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 28 28" aria-hidden="true">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="14" cy="7.5" rx="5" ry="6.5" transform={`rotate(${a} 14 14)`} fill="var(--petal-fill)" stroke="var(--ink)" strokeWidth="1.6" />
      ))}
      <circle cx="14" cy="14" r="3.6" fill="var(--butter)" stroke="var(--ink)" strokeWidth="1.6" />
    </svg>
  );
}

/** Small heart */
export function Heart({ className, size = 18 }: Props) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.2 0 3.7 1.2 5.4 3.2 1.7-2 3.2-3.2 5.4-3.2 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21Z" fill="currentColor" />
    </svg>
  );
}

/** Rosette ribbon for the award */
export function Rosette({ className, size = 72 }: Props) {
  const scallops = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return <circle key={i} cx={36 + Math.cos(a) * 22} cy={30 + Math.sin(a) * 22} r="7" fill="var(--butter)" />;
  });
  return (
    <svg className={className} width={size} height={size * 1.25} viewBox="0 0 72 90" aria-hidden="true">
      <path d="M24 44 L14 86 L26 78 L32 90 L38 50 Z" fill="var(--lilac)" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M48 44 L58 86 L46 78 L40 90 L34 50 Z" fill="var(--lilac)" stroke="var(--ink)" strokeWidth="1.5" />
      {scallops}
      <circle cx="36" cy="30" r="22" fill="var(--butter)" stroke="var(--ink)" strokeWidth="1.5" />
      <circle cx="36" cy="30" r="15" fill="#fff" stroke="var(--ink)" strokeWidth="1.5" />
      <text x="36" y="37" textAnchor="middle" fontFamily="'Playfair Display', Georgia, serif" fontSize="20" letterSpacing="0.5" fill="#3b1828">2nd</text>
    </svg>
  );
}
