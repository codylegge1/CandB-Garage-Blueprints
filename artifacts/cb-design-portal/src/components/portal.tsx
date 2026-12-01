import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { QGMark } from './brand';
import { ModelScopeNotice } from './model-scope';

const NAV = [['/', 'Overview'], ['/automotive', 'Automotive'], ['/marketplace', 'Marketplace'], ['/brand', 'Brand'], ['/design-system', 'System'], ['/flows', 'Flows'], ['/viewer', 'Viewer'], ['/dashboards', 'Dashboards'], ['/research', 'Research'], ['/documents', 'Documents']];

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function PortalShell({ children }: { children: ReactNode }) {
  const [loc] = useLocation();
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-[100dvh] bg-background grain">
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur border-b border-ink/10">
        <div className="flex items-center gap-6 px-5 lg:px-10 h-14">
          <Link href="/" className="text-ink" data-testid="link-portal-home"><QGMark /></Link>
          <span className="hidden xl:inline font-mono text-[10px] uppercase tracking-[0.2em] text-ink/50">for C&amp;B Garage Custom Builds · v1.3 discovery</span>
          <nav className="hidden lg:flex ml-auto gap-1">{NAV.map(([h, l]) => <Link key={h} href={h} data-testid={`nav-portal-${l.toLowerCase()}`} className={`px-2.5 py-1.5 text-[13px] rounded-sm transition-colors ${loc === h ? 'bg-ink text-bone' : 'text-ink/70 hover:text-ink'}`}>{l}</Link>)}</nav>
          <button className="lg:hidden ml-auto" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && <nav className="lg:hidden grid px-5 pb-4 rise">{NAV.map(([h, l]) => <Link key={h} href={h} onClick={() => setOpen(false)} className="py-2 font-display font-black uppercase text-2xl">{l}</Link>)}</nav>}
      </header>
      <main key={loc} className="rise"><ModelScopeNotice />{children}</main>
      <footer className="border-t border-ink/10 px-5 lg:px-10 py-8 flex flex-wrap gap-4 justify-between text-[11px] font-mono uppercase tracking-wider text-ink/50">
        <span>Prepared by QuickGrowth.AI for C&amp;B Garage Custom Builds</span>
        <span>Design prototype · all metrics, reviews, listings are demo data · no development pricing</span>
      </footer>
    </div>
  );
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`font-mono text-[10.5px] uppercase tracking-[0.24em] text-copper ${className}`}>{children}</div>;
}

export function PageHead({ k, title, lede, children }: { k: string; title: ReactNode; lede?: string; children?: ReactNode }) {
  return (
    <section className="px-5 lg:px-10 pt-14 pb-10 border-b border-ink/10 blueprint-grid">
      <Eyebrow>{k}</Eyebrow>
      <h1 className="font-display font-black uppercase text-6xl md:text-8xl leading-[0.85] mt-3 max-w-5xl">{title}</h1>
      {lede && <p className="text-lg text-ink/70 mt-5 max-w-2xl">{lede}</p>}
      {children}
    </section>
  );
}

/** Scaled live iframe of a preview route */
export function Frame({ path, w, h, scale, className = '', title }: { path: string; w: number; h: number; scale: number; className?: string; title: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ width: w * scale, height: h * scale }}>
      <iframe title={title} src={`${base}${path}`} loading="lazy" style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: '0 0', border: 0 }} />
    </div>
  );
}

export function OpenLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="inline-flex items-center gap-1 text-[12px] uppercase tracking-[0.14em] font-semibold text-ink hover:text-copper transition-colors">{children}<ArrowUpRight size={14} /></Link>;
}
