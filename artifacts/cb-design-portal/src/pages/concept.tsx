import { Link } from 'wouter';
import { PortalShell, PageHead, Eyebrow, Frame, OpenLink } from '@/components/portal';
import { DemoTag } from '@/components/brand';
import { PROVINCES } from '@/data/content';
import { ScopeLedger, ProductRoleMatrix } from '@/components/model-scope';

const DATA = {
  store: {
    k: 'Business one · Automotive lifestyle brand',
    title: <>C&amp;B Garage <span className="text-copper">Store</span></>,
    lede: 'C&B Garage Custom Builds is the sole seller: apparel, merchandise and parts, led by build storytelling. The intended model includes proposed promotional vehicle giveaways associated with merchandise purchases, documented in the scope notes below and outside this prototype.',
    audience: ['Truck owners and off-road crews', 'Motorsport and tuner communities', 'Customers commissioning custom parts', 'Brand fans buying apparel and goods'],
    ia: [['Shop', ['Apparel', 'Parts', 'Accessories', 'Search & filter', 'Product detail']], ['Builds', ['Build showcase', 'Build gallery', 'Shop journal']], ['Account', ['Orders', 'Tracking', 'Saved', 'Notifications']], ['Help', ['Support', 'FAQ', 'Shipping & returns', 'Privacy & legal']]],
    web: ['home', 'giveaway', 'build-gallery', 'shop', 'parts', 'product', 'cart', 'checkout', 'tracking', 'account', 'journal', 'about', 'support', 'faq', 'shipping', 'legal', 'login', 'saved'],
    app: ['splash', 'onboarding', 'home', 'giveaway', 'build-gallery', 'search', 'product', 'cart', 'checkout', 'tracking', 'saved', 'notifications', 'account', 'support'],
    nav: 'Home · Shop · Builds · Cart · Account',
    accent: 'bg-char',
  },
  market: {
    k: 'Business two · Canada-wide marketplace',
    title: <>C&amp;B <span className="text-boreal">Marketplace</span></>,
    lede: 'Buyers, independent sellers and platform administrators. The intended model has sellers proposing items for prize draws with numbered paid spots; that model is documented in the scope notes and not represented as complete here. Designed: browsing, seller profiles, submissions, accounts, support and admin review.',
    audience: ['Private sellers moving vehicles, sleds and trailers', 'Rural and northern buyers needing ship-or-pickup clarity', 'Small dealers and garages', 'Parts hunters and collectors'],
    ia: [['Explore', ['Categories', 'Search results', 'Province & city', 'Listing / vehicle detail', 'Seller profile']], ['Sell', ['Create listing', 'Delivery & transport', 'Preview + submit for review', 'Drafts / pending / rejected', 'Seller dashboard']], ['Messages', ['Conversations', 'In-chat safety hints', 'Report']], ['Trust', ['Safety centre', 'Help centre', 'Verification', 'Settings']]],
    web: ['home', 'browse', 'search', 'location', 'listing', 'vehicle', 'seller', 'sell', 'preview', 'manage', 'messages', 'report', 'safety', 'help', 'dashboard', 'settings', 'register', 'saved'],
    app: ['splash', 'onboarding', 'register', 'home', 'browse', 'search', 'location', 'vehicle', 'seller', 'saved', 'sell', 'preview', 'manage', 'messages', 'notifications', 'profile', 'settings', 'help'],
    nav: 'Explore · Saved · Sell · Messages · Profile',
    accent: 'bg-boreal',
  },
};

export default function Concept({ business }: { business: 'store' | 'market' }) {
  const d = DATA[business];
  return (
    <PortalShell>
      <PageHead k={d.k} title={d.title} lede={d.lede}><div className="flex flex-wrap gap-4 mt-6"><OpenLink href={`/preview/${business}/home`}>Open full-screen web prototype</OpenLink><OpenLink href={`/viewer?b=${business}&d=iphone`}>Open in iPhone viewer</OpenLink><OpenLink href="/dashboards">Admin dashboard</OpenLink></div></PageHead>
      <section className="px-5 lg:px-10 py-14 grid lg:grid-cols-[1fr_2fr] gap-10">
        <div><Eyebrow>Audience</Eyebrow><ul className="mt-4 space-y-2">{d.audience.map((a) => <li key={a} className="border-b border-ink/10 pb-2">{a}</li>)}</ul></div>
        <div><Eyebrow>Information architecture</Eyebrow><div className="mt-4 grid sm:grid-cols-2 xl:grid-cols-4 gap-3">{d.ia.map(([h, items]) => <div key={h as string} className="border border-ink/15 rounded-sm bg-paper"><div className={`${d.accent} text-bone px-3 py-2 font-display font-black uppercase text-lg`}>{h as string}</div><ul className="p-3 space-y-1.5 text-sm">{(items as string[]).map((i) => <li key={i} className="flex gap-2"><span className="text-copper">└</span>{i}</li>)}</ul></div>)}</div></div>
      </section>
      <section id="scope" className="px-5 lg:px-10 pb-14 grid xl:grid-cols-2 gap-6 scroll-mt-20"><ScopeLedger product={business} /><ProductRoleMatrix product={business} /></section>
      <section className="px-5 lg:px-10 pb-14">
        <div className="flex items-end justify-between mb-5"><div><Eyebrow>Website interface gallery</Eyebrow><h2 className="font-display font-black uppercase text-4xl mt-1">{d.web.length} web screens</h2></div><DemoTag className="text-ink">Live renders</DemoTag></div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">{d.web.map((s) => <Link key={s} href={`/preview/${business}/${s}`} className="group block" data-testid={`thumb-web-${s}`}><div className="border border-ink/15 rounded-sm overflow-hidden bg-ink pointer-events-none group-hover:border-copper transition-colors"><Frame title={s} path={`/preview/${business}/${s}`} w={1440} h={900} scale={0.215} /></div><div className="flex justify-between mt-2 text-sm"><span className="capitalize font-medium">{s}</span><span className="font-mono text-[11px] text-ink/50">/preview/{business}/{s}</span></div></Link>)}</div>
      </section>
      <section className="px-5 lg:px-10 py-14 bg-ink text-bone">
        <Eyebrow className="text-copper-soft">Mobile application gallery</Eyebrow><h2 className="font-display font-black uppercase text-4xl mt-1">Native-style app · {d.nav}</h2>
        <div className="flex gap-5 overflow-x-auto no-scrollbar mt-6 pb-2">{d.app.map((s, i) => { const dev = i % 2 ? 'android' : 'ios'; return <Link key={s} href={`/preview/${business}/${s}?device=${dev}`} className="shrink-0"><div className={`p-2 bg-[#0d0e10] ${dev === 'ios' ? 'rounded-[30px]' : 'rounded-[20px]'} pointer-events-none`}><div className={`overflow-hidden ${dev === 'ios' ? 'rounded-[24px]' : 'rounded-[14px]'}`}><Frame title={s} path={`/preview/${business}/${s}?device=${dev}`} w={390} h={844} scale={0.42} /></div></div><div className="text-[12px] mt-2 capitalize">{s} <span className="text-bone/45 font-mono">· {dev}</span></div></Link>; })}</div>
      </section>
      <section className="px-5 lg:px-10 py-14 grid lg:grid-cols-2 gap-10">
        <div><Eyebrow>Canadian requirements</Eyebrow><h3 className="font-display font-black uppercase text-3xl mt-1">Built for 13 jurisdictions</h3><div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 mt-4">{PROVINCES.map((p) => <div key={p.code} className="border border-ink/15 px-2 py-1.5 text-[12px] rounded-sm"><span className="font-mono text-copper mr-1.5">{p.code}</span>{p.name}</div>)}</div></div>
        <ul className="space-y-3 text-sm self-end">{[['Currency', 'CAD with en-CA / fr-CA formatting; provincial GST/HST/QST/PST handling.'], ['Postal codes', 'A1A 1A1 validation; marketplace shows only first three characters publicly.'], ['Metric', 'Kilometres, centimetres, kilograms in all specs.'], ['French-readiness', 'Externalised strings, flexible layouts for ~20% longer French copy, bilingual category names.'], ['Privacy', 'PIPEDA and Quebec Law 25 considerations; legal review required.'], ['Remote & rural', 'Northern shipping zones, pickup-or-ship toggles, radius in km.']].map(([a, b]) => <li key={a} className="grid grid-cols-[130px_1fr] gap-3 border-t border-ink/10 pt-3"><span className="font-mono text-[11px] uppercase tracking-wider text-copper">{a}</span><span className="text-ink/75">{b}</span></li>)}</ul>
      </section>
    </PortalShell>
  );
}
