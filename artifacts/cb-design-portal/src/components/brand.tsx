import { useId, type ReactNode } from 'react';
import { img } from '@/data/content';

type MarkProps = { fg?: string; accent?: string; size?: number; className?: string };

function Turbo({ cx, cy, r, fg, accent }: { cx: number; cy: number; r: number; fg: string; accent: string }) {
  const blades = Array.from({ length: 10 }, (_, i) => i * 36);
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={fg} strokeWidth={r * 0.16} />
      {blades.map((a) => (
        <path key={a} d={`M${cx} ${cy} q ${r * 0.35} ${-r * 0.2} ${r * 0.72} 0`} stroke={fg} strokeWidth={r * 0.08} fill="none" transform={`rotate(${a} ${cx} ${cy})`} />
      ))}
      <circle cx={cx} cy={cy} r={r * 0.22} fill={accent} />
    </g>
  );
}

function Wrench({ rot, fg }: { rot: number; fg: string }) {
  return (
    <g transform={`rotate(${rot} 100 100)`}>
      <rect x="96" y="52" width="8" height="96" rx="3" fill={fg} />
      <path d="M86 44 a14 14 0 1 1 28 0 l-6 6 h-16 z" fill={fg} />
      <circle cx="100" cy="38" r="6" fill="var(--wbg)" />
      <circle cx="100" cy="156" r="11" fill="none" stroke={fg} strokeWidth="6" />
    </g>
  );
}

/** Concept A — Refined Original: same badge DNA, rebuilt geometry, even type on path */
export function MarkA({ fg = '#eee9df', accent = '#c4622d', size = 160, className, bg = '#141518' }: MarkProps & { bg?: string }) {
  const uid = useId().replace(/:/g, '');
  const top = `topArc-${uid}`; const bot = `botArc-${uid}`;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} style={{ ['--wbg' as string]: bg }} role="img" aria-label="C&B Garage Custom Builds — Concept A">
      <defs>
        <path id={top} d="M30 100 a70 70 0 0 1 140 0" />
        <path id={bot} d="M38 104 a62 62 0 0 0 124 0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill={bg} />
      <circle cx="100" cy="100" r="90" fill="none" stroke={fg} strokeWidth="3" />
      <circle cx="100" cy="100" r="62" fill="none" stroke={fg} strokeWidth="1.2" opacity=".5" />
      <text fill={fg} fontFamily="Big Shoulders Display" fontWeight="900" fontSize="25" letterSpacing="2"><textPath href={`#${top}`} startOffset="50%" textAnchor="middle">C&amp;B GARAGE</textPath></text>
      <text fill={fg} fontFamily="Big Shoulders Display" fontWeight="800" fontSize="17" letterSpacing="2.5"><textPath href={`#${bot}`} startOffset="50%" textAnchor="middle" dominantBaseline="hanging">CUSTOM BUILDS</textPath></text>
      <g transform="translate(100 100) scale(.52) translate(-100 -100)">
        <Wrench rot={-40} fg={fg} />
        <Wrench rot={40} fg={fg} />
      </g>
      <Turbo cx={100} cy={100} r={18} fg={fg} accent={accent} />
      <text x="54" y="104" fill={fg} fontFamily="JetBrains Mono" fontSize="8" textAnchor="middle" fontWeight="700">EST.</text>
      <text x="146" y="104" fill={fg} fontFamily="JetBrains Mono" fontSize="8" textAnchor="middle" fontWeight="700">2026</text>
    </svg>
  );
}

/** Concept B — Premium Automotive: machined plate monogram */
export function MarkB({ fg = '#eee9df', accent = '#c4622d', size = 160, className, bg = '#141518' }: MarkProps & { bg?: string }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label="C&B Garage — Concept B">
      <path d="M100 6 L184 40 V118 C184 158 146 184 100 196 C54 184 16 158 16 118 V40 Z" fill={bg} stroke={fg} strokeWidth="3" />
      <path d="M100 18 L172 47 V117 C172 150 140 172 100 183 C60 172 28 150 28 117 V47 Z" fill="none" stroke={fg} strokeWidth="1" opacity=".4" />
      <text x="100" y="58" fill={fg} fontFamily="JetBrains Mono" fontSize="9" letterSpacing="4" textAnchor="middle">EST · 2026</text>
      <text x="100" y="122" fill={fg} fontFamily="Big Shoulders Display" fontWeight="900" fontSize="64" textAnchor="middle" letterSpacing="-1">C<tspan fill={accent}>&amp;</tspan>B</text>
      <rect x="52" y="132" width="96" height="2" fill={accent} />
      <text x="100" y="152" fill={fg} fontFamily="Big Shoulders Display" fontWeight="700" fontSize="13" letterSpacing="5" textAnchor="middle">GARAGE</text>
      <text x="100" y="167" fill={fg} fontFamily="Big Shoulders Display" fontWeight="600" fontSize="8.5" letterSpacing="3.2" textAnchor="middle" opacity=".8">CUSTOM BUILDS</text>
    </svg>
  );
}

/** Concept C — Modern Digital: turbine-ampersand symbol for small sizes */
export function MarkC({ fg = '#eee9df', accent = '#c4622d', size = 160, className, bg = '#1b1c1f', rounded = true }: MarkProps & { bg?: string; rounded?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} role="img" aria-label="C&B — Concept C">
      <rect width="200" height="200" rx={rounded ? 44 : 0} fill={bg} />
      <circle cx="100" cy="100" r="62" fill="none" stroke={fg} strokeWidth="14" strokeDasharray="300 90" transform="rotate(-30 100 100)" />
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d="M100 100 q 16 -10 34 0" stroke={fg} strokeWidth="7" strokeLinecap="round" fill="none" transform={`rotate(${i * 60} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="12" fill={accent} />
      <rect x="150" y="38" width="16" height="16" rx="3" fill={accent} />
    </svg>
  );
}

export function Wordmark({ dark = false, sub, className = '' }: { dark?: boolean; sub?: string; className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <TurboIcon size={34} tile={dark ? '#26272b' : '#1b1c1f'} />
      <div className="leading-none">
        <div className={`font-display font-black text-[19px] uppercase tracking-wide ${dark ? 'text-bone' : 'text-ink'}`}>C<span className="text-copper">&amp;</span>B Garage</div>
        <div className={`font-mono text-[9px] tracking-[0.22em] uppercase mt-0.5 ${dark ? 'text-bone/60' : 'text-ink/60'}`}>{sub ?? 'Custom Builds'}</div>
      </div>
    </div>
  );
}

export function OriginalBadge({ className = '' }: { className?: string }) {
  return <img src={img('cb-original-badge.jpg')} alt="Original C&B Garage Custom Builds badge supplied by client" className={className} />;
}

export function QGMark({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="grid place-items-center w-7 h-7 rounded-full border-2 border-current font-display font-black text-[13px]">Q</span>
      <span className="font-semibold tracking-tight text-[15px]">QuickGrowth<span className="text-copper">.AI</span></span>
    </div>
  );
}

export function DemoTag({ children = 'Demo data', className = '' }: { children?: ReactNode; className?: string }) {
  return <span className={`inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] px-1.5 py-0.5 rounded-sm border border-dashed border-current opacity-80 ${className}`}>{children}</span>;
}

/** Refined turbo + crossed wrenches icon (preliminary, vector). Cream artwork, sits on a dark tile. */
export function TurboIcon({ size = 40, tile = '#1b1c1f', round = false, className = '' }: { size?: number; tile?: string | null; round?: boolean; className?: string }) {
  return (
    <span className={`relative inline-grid place-items-center shrink-0 ${round ? 'rounded-full' : 'rounded-[22%]'} ${className}`} style={{ width: size, height: size, background: tile ?? 'transparent' }}>
      <img src={img('cb-turbo-refined.svg')} alt="" aria-hidden="true" className="w-[86%] h-[86%] object-contain" draggable={false} />
    </span>
  );
}

/** Horizontal company lockup — preliminary artwork, not an approved trademark. */
export function Lockup({ tone = 'dark', size = 'md', sub = 'Custom Builds · Est. 2026', name = <>C<span className="text-copper">&amp;</span>B Garage</>, tile, className = '' }: { tone?: 'dark' | 'light'; size?: 'sm' | 'md' | 'lg'; sub?: ReactNode; name?: ReactNode; tile?: string; className?: string }) {
  const s = { sm: [30, 'text-[17px]', 'text-[8.5px]'], md: [44, 'text-[24px]', 'text-[9.5px]'], lg: [84, 'text-[48px] md:text-[60px]', 'text-[11px]'] }[size] as [number, string, string];
  const light = tone === 'light';
  return (
    <div className={`flex items-center gap-3 ${className}`} data-testid="lockup-cb">
      <TurboIcon size={s[0]} tile={tile ?? (light ? '#1b1c1f' : '#26272b')} />
      <span className={`w-px self-stretch ${light ? 'bg-ink/20' : 'bg-bone/20'}`} />
      <div className="leading-none">
        <div className={`font-display font-black uppercase tracking-[0.02em] ${s[1]} ${light ? 'text-ink' : 'text-bone'}`}>{name}</div>
        <div className={`font-mono tracking-[0.26em] uppercase mt-1 ${s[2]} ${light ? 'text-ink/55' : 'text-bone/55'}`}>{sub}</div>
      </div>
    </div>
  );
}

/** Compact, consistent prototype status. Links to the scope notes instead of repeating disclaimers. */
export function ScopeChip({ tone = 'dark', label = 'Design prototype', className = '' }: { tone?: 'dark' | 'light'; label?: string; className?: string }) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  return (
    <a href={`${base}/research#scope`} target="_top" data-testid="link-scope-notes" className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] px-2 py-1 rounded-sm border transition-colors ${tone === 'dark' ? 'border-bone/20 text-bone/70 hover:text-bone hover:border-copper' : 'border-ink/15 text-ink/60 hover:text-ink hover:border-copper'} ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-signal" />{label}<span className="opacity-60">· scope notes</span>
    </a>
  );
}

export type ScopeStatus = 'Proposed' | 'Designed' | 'Local demo' | 'Out of scope';
export function StatusBadge({ s, className = '' }: { s: ScopeStatus; className?: string }) {
  const c = { Proposed: 'bg-signal/20 text-[#6b4c0b] border-signal/50', Designed: 'bg-boreal-soft text-boreal border-boreal/30', 'Local demo': 'bg-copper/12 text-copper border-copper/40', 'Out of scope': 'bg-ink/6 text-ink/60 border-ink/25 border-dashed' }[s];
  return <span data-testid={`status-${s.toLowerCase().replace(/ /g, '-')}`} className={`inline-flex items-center font-mono text-[9.5px] uppercase tracking-[0.14em] px-1.5 py-0.5 rounded-sm border whitespace-nowrap ${c} ${className}`}>{s}</span>;
}
