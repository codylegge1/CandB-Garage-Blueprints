import { useEffect, useRef, useState } from 'react';
import { useSearch } from 'wouter';
import { Monitor, Tablet, Smartphone, LayoutDashboard, ExternalLink, RotateCcw } from 'lucide-react';
import { PortalShell, Eyebrow, base } from '@/components/portal';
import { STORE_SCREENS, MARKET_SCREENS, STORE_ADMIN, MARKET_ADMIN } from '@/data/content';
import { slug } from '@/proto/admin';

const DEVICES = {
  desktop: { l: 'Desktop', w: 1440, h: 900, I: Monitor },
  tablet: { l: 'Tablet', w: 768, h: 1024, I: Tablet },
  mobile: { l: 'Mobile web', w: 390, h: 844, I: Smartphone },
  iphone: { l: 'iPhone app', w: 390, h: 844, I: Smartphone },
  android: { l: 'Android app', w: 412, h: 892, I: Smartphone },
  admin: { l: 'Admin', w: 1440, h: 900, I: LayoutDashboard },
} as const;
type D = keyof typeof DEVICES;

export function DeviceViewer({ initialB = 'store', initialD = 'desktop', compact = false }: { initialB?: 'store' | 'market'; initialD?: D; compact?: boolean }) {
  const [b, setB] = useState<'store' | 'market'>(initialB);
  const [d, setD] = useState<D>(initialD);
  const [screen, setScreen] = useState('home');
  const [nonce, setNonce] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const [avail, setAvail] = useState(1000);
  useEffect(() => { const el = wrap.current; if (!el) return; const ro = new ResizeObserver(() => setAvail(el.clientWidth)); ro.observe(el); return () => ro.disconnect(); }, []);
  const dev = DEVICES[d];
  const isApp = d === 'iphone' || d === 'android';
  const screens: readonly string[] = d === 'admin' ? (b === 'store' ? STORE_ADMIN : MARKET_ADMIN).map(slug) : b === 'store' ? STORE_SCREENS : MARKET_SCREENS;
  const scr = screens.includes(screen) ? screen : screens.includes('home') ? 'home' : screens[0];
  const path = d === 'admin' ? `/preview/${b}-admin/${scr}` : `/preview/${b}/${scr}${isApp ? `?device=${d === 'iphone' ? 'ios' : 'android'}` : ''}`;
  const pad = isApp ? 28 : 0;
  const maxH = compact ? 620 : 780;
  const scale = Math.min(1, (avail - 40) / (dev.w + pad), maxH / (dev.h + pad + (isApp ? 0 : 28)));
  return (
    <div className="bg-ink text-bone rounded-md overflow-hidden" data-testid="device-viewer">
      <div className="flex flex-wrap items-center gap-2 p-3 border-b border-white/10">
        <div className="flex rounded-sm overflow-hidden border border-white/15">{(['store', 'market'] as const).map((x) => <button key={x} data-testid={`viewer-business-${x}`} onClick={() => setB(x)} className={`px-3 h-8 text-[12px] uppercase tracking-wider transition-colors ${b === x ? (x === 'store' ? 'bg-copper text-paper' : 'bg-boreal text-paper') : 'text-bone/60'}`}>{x === 'store' ? 'Automotive store' : 'Marketplace'}</button>)}</div>
        <div className="flex flex-wrap gap-1">{(Object.keys(DEVICES) as D[]).map((k) => { const I = DEVICES[k].I; return <button key={k} data-testid={`viewer-device-${k}`} onClick={() => setD(k)} className={`flex items-center gap-1.5 px-2.5 h-8 rounded-sm text-[12px] transition-colors ${d === k ? 'bg-bone text-ink' : 'text-bone/65 hover:text-bone'}`}><I size={14} />{DEVICES[k].l}</button>; })}</div>
        <select data-testid="viewer-screen" value={scr} onChange={(e) => setScreen(e.target.value)} className="ml-auto bg-graphite h-8 px-2 rounded-sm text-[12px] capitalize">{screens.map((s) => <option key={s} value={s}>{s.replace(/-/g, ' ')}</option>)}</select>
        <button aria-label="Reload" onClick={() => setNonce(nonce + 1)} className="w-8 h-8 grid place-items-center text-bone/60 hover:text-bone"><RotateCcw size={14} /></button>
        <a href={`${base}${path}`} target="_blank" rel="noreferrer" className="w-8 h-8 grid place-items-center text-bone/60 hover:text-copper" aria-label="Open full screen"><ExternalLink size={14} /></a>
      </div>
      <div ref={wrap} className="blueprint-grid-dark flex justify-center items-start p-5 overflow-hidden" style={{ minHeight: (dev.h + pad + 28) * scale + 40 }}>
        <div style={{ width: (dev.w + pad) * scale, height: (dev.h + pad + (isApp ? 0 : 28)) * scale }} className="transition-all duration-500">
          <div style={{ width: dev.w + pad, transform: `scale(${scale})`, transformOrigin: '0 0' }}>
            {isApp ? (
              <div className={`p-[14px] bg-[#0d0e10] shadow-2xl ${d === 'iphone' ? 'rounded-[56px]' : 'rounded-[36px]'}`}>
                <div className={`overflow-hidden ${d === 'iphone' ? 'rounded-[44px]' : 'rounded-[24px]'}`}><iframe key={path + nonce} title="Prototype" src={`${base}${path}`} style={{ width: dev.w, height: dev.h, border: 0, display: 'block' }} /></div>
              </div>
            ) : (
              <div className="rounded-md overflow-hidden shadow-2xl bg-graphite">
                <div className="h-7 flex items-center gap-1.5 px-3"><span className="w-2.5 h-2.5 rounded-full bg-copper" /><span className="w-2.5 h-2.5 rounded-full bg-bone/30" /><span className="w-2.5 h-2.5 rounded-full bg-bone/30" /><span className="ml-3 font-mono text-[10px] text-bone/50">{b === 'store' ? 'cbgarage.ca' : 'marketplace.cbgarage.ca'}{path.replace(/^\/preview\/[^/]+/, '').split('?')[0]} · {dev.w}×{dev.h}</span></div>
                <iframe key={path + nonce} title="Prototype" src={`${base}${path}`} style={{ width: dev.w, height: dev.h, border: 0, display: 'block' }} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ViewerPage() {
  const s = new URLSearchParams(useSearch());
  const b = s.get('b') === 'market' ? 'market' : 'store';
  const d = (s.get('d') as D) || 'desktop';
  return (
    <PortalShell>
      <section className="px-5 lg:px-10 py-10">
        <Eyebrow>Interface viewer</Eyebrow>
        <h1 className="font-display font-black uppercase text-5xl md:text-7xl mt-2">Every screen, every size.</h1>
        <p className="text-ink/65 mt-3 max-w-2xl">Switch business, device and screen. Each frame is a live, real-width prototype — click through it like the finished product.</p>
        <div className="mt-8"><DeviceViewer initialB={b} initialD={d in DEVICES ? d : 'desktop'} /></div>
      </section>
    </PortalShell>
  );
}
