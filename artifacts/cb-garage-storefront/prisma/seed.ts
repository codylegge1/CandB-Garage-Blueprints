import { FAQ_DEFAULTS, POLICY_DEFAULTS, REVIEW_DEFAULTS } from "../src/lib/content-defaults";
import { PrismaClient, MembershipTier, GiveawayStatus, EntrySource, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const IMG = {
  badge: "/images/cb-badge.jpg",
  hero: "/images/hero-truck.jpg",
  c10: "/images/build-c10.jpg",
  modern: "/images/build-modern.jpg",
  red: "/images/build-red.jpg",
  white: "/images/build-white.jpg",
  engine: "/images/engine.jpg",
  tee: "/images/merch-tee.jpg",
  hoodie: "/images/merch-hoodie.jpg",
  hat: "/images/merch-hat.jpg",
  flannel: "/images/merch-flannel.jpg",
  spray: "/images/merch-spray.jpg",
  tank: "/images/merch-tank.jpg",
};

const APP = ["S", "M", "L", "XL", "2XL", "3XL"];

async function main() {
  await prisma.drawWinner.deleteMany();
  await prisma.draw.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.entry.deleteMany();
  await prisma.amoeRequest.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.membership.deleteMany();
  await prisma.productCollection.deleteMany();
  await prisma.product.deleteMany();
  await prisma.collection.deleteMany();
  await prisma.pastWinner.deleteMany();
  await prisma.giveaway.deleteMany();
  await prisma.membershipPlan.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.user.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.faq.deleteMany();
  await prisma.review.deleteMany();
  await prisma.policy.deleteMany();

  const adminHash = await bcrypt.hash("admin1234", 10);
  const crewHash = await bcrypt.hash("crew1234", 10);

  const admin = await prisma.user.create({
    data: {
      email: "admin@cbgarage.local",
      name: "Shop Admin",
      passwordHash: adminHash,
      role: Role.ADMIN,
    },
  });

  const crew = await prisma.user.create({
    data: {
      email: "crew@cbgarage.local",
      name: "Crew Member",
      passwordHash: crewHash,
      role: Role.CUSTOMER,
    },
  });

  const collections = [
    { slug: "all-products", title: "Shop All", blurb: "Everything on the rack, every bundle, every drop.", groupName: "Shop", sortOrder: 1 },
    { slug: "new-drops", title: "New Drops", blurb: "Fresh off the press. Small runs, no reprints.", groupName: "Shop", sortOrder: 2 },
    { slug: "hoodies", title: "Hoodies", blurb: "Fleece for cold shop mornings.", groupName: "Apparel", sortOrder: 10 },
    { slug: "t-shirts", title: "Tees", blurb: "Heavyweight cotton, garment-dyed.", groupName: "Apparel", sortOrder: 11 },
    { slug: "hats", title: "Hats", blurb: "Snapbacks, ropes and dad caps.", groupName: "Apparel", sortOrder: 12 },
    { slug: "tanks", title: "Tanks", blurb: "For July in an unair-conditioned bay.", groupName: "Apparel", sortOrder: 13 },
    { slug: "dixxon-flannels", title: "Flannels", blurb: "Heavy plaid, pearl snaps.", groupName: "Apparel", sortOrder: 14 },
    { slug: "bundles", title: "Bundles", blurb: "Kitted-out sets with stacked bonus entries.", groupName: "Shop", sortOrder: 3 },
    { slug: "featured", title: "Best Sellers", blurb: "The pieces the crew keeps reaching for.", groupName: "Shop", sortOrder: 4 },
    { slug: "last-chance", title: "Last Chance", blurb: "Final sizes from retired runs.", groupName: "Shop", sortOrder: 5 },
    { slug: "ecoclean-aio-spray", title: "Vehicle Care", blurb: "All-in-one waterless wash for paint, glass and trim.", groupName: "Garage", sortOrder: 20 },
    { slug: "newest-crb-designs", title: "C&B Limited", blurb: "Numbered designs from the shop wall.", groupName: "Shop", sortOrder: 6 },
    { slug: "signature-collection", title: "Signature Collection", blurb: "Core pieces built to outlast the truck.", groupName: "Shop", sortOrder: 7 },
    { slug: "quickentries", title: "Quick Entries", blurb: "One-time entry packages for the current build.", groupName: "Shop", sortOrder: 8 },
    { slug: "membership", title: "Membership", blurb: "Monthly crew tiers with automatic entries.", groupName: "Shop", sortOrder: 9 },
    { slug: "womens-1", title: "Women's", blurb: "Cuts built for the women who build.", groupName: "Apparel", sortOrder: 15 },
  ];

  for (const c of collections) {
    await prisma.collection.create({ data: c });
  }

  type PIn = {
    slug: string;
    name: string;
    price: number;
    type: string;
    image: string;
    cols: string[];
    entries: number;
    desc: string;
    compareAt?: number;
    colors?: string[];
    sizes?: string[];
    tag?: string;
    isQuickEntry?: boolean;
    isMembership?: boolean;
    membershipTier?: MembershipTier;
  };

  const products: PIn[] = [
    { slug: "turbo-badge-heavyweight-tee", name: "Turbo Badge Heavyweight Tee", price: 34, type: "T-Shirt", image: IMG.tee, cols: ["t-shirts", "featured", "signature-collection"], entries: 40, desc: "6.5 oz garment-dyed cotton with the full C&B badge across the chest.", tag: "Best Seller" },
    { slug: "est-2026-pocket-tee", name: "Est. 2026 Pocket Tee", price: 30, type: "T-Shirt", image: IMG.tee, cols: ["t-shirts", "new-drops"], entries: 30, desc: "Founding-year pocket tee. Relaxed fit, printed in small batches.", tag: "New" },
    { slug: "crossed-wrench-tee", name: "Crossed Wrench Tee", price: 32, type: "T-Shirt", image: IMG.tee, cols: ["t-shirts", "newest-crb-designs"], entries: 50, desc: "Limited numbered run featuring the crossed-wrench mark.", tag: "Limited" },
    { slug: "shop-floor-tee-retired", name: "Shop Floor Tee (Retired)", price: 22, type: "T-Shirt", image: IMG.tee, cols: ["t-shirts", "last-chance"], entries: 20, desc: "Final sizes from the first shop-floor run.", compareAt: 32, sizes: ["S", "XL", "3XL"], tag: "Last Chance" },
    { slug: "ember-pullover-hoodie", name: "Ember Pullover Hoodie", price: 72, type: "Hoodie", image: IMG.hoodie, cols: ["hoodies", "featured", "new-drops"], entries: 90, desc: "14 oz brushed fleece in Burnt Ember with embroidered badge.", tag: "New" },
    { slug: "garage-zip-hoodie", name: "Garage Zip Hoodie", price: 78, type: "Hoodie", image: IMG.hoodie, cols: ["hoodies", "signature-collection"], entries: 100, desc: "Heavy zip hoodie with metal hardware and Custom Builds arc." },
    { slug: "cold-start-hoodie", name: "Cold Start Hoodie", price: 64, type: "Hoodie", image: IMG.hoodie, cols: ["hoodies", "newest-crb-designs"], entries: 80, desc: "Limited graphic run for 5 a.m. diesel warm-ups.", tag: "Limited" },
    { slug: "night-shift-hoodie", name: "Night Shift Hoodie", price: 48, type: "Hoodie", image: IMG.hoodie, cols: ["hoodies", "last-chance"], entries: 60, desc: "Retired colorway, a few sizes left.", compareAt: 68, sizes: ["M", "L"], tag: "Last Chance" },
    { slug: "badge-patch-snapback", name: "Badge Patch Snapback", price: 36, type: "Hat", image: IMG.hat, cols: ["hats", "featured", "signature-collection"], entries: 40, desc: "Structured six-panel with woven C&B badge patch.", sizes: ["One Size"], tag: "Best Seller" },
    { slug: "rope-trucker-cap", name: "Rope Trucker Cap", price: 34, type: "Hat", image: IMG.hat, cols: ["hats", "new-drops"], entries: 35, desc: "Retro rope-front trucker with ember piping.", sizes: ["One Size"] },
    { slug: "low-pro-dad-cap", name: "Low Pro Dad Cap", price: 30, type: "Hat", image: IMG.hat, cols: ["hats", "newest-crb-designs"], entries: 30, desc: "Unstructured washed twill with tonal embroidery.", sizes: ["One Size"], tag: "Limited" },
    { slug: "heat-cycle-tank", name: "Heat Cycle Tank", price: 28, type: "Tank", image: IMG.tank, cols: ["tanks", "new-drops"], entries: 25, desc: "Drop armhole muscle tank. Lightweight slub cotton." },
    { slug: "bay-door-tank", name: "Bay Door Tank", price: 26, type: "Tank", image: IMG.tank, cols: ["tanks", "featured"], entries: 25, desc: "Classic ribbed tank with small chest badge." },
    { slug: "womens-cropped-badge-tee", name: "Women's Cropped Badge Tee", price: 32, type: "Women's", image: IMG.tank, cols: ["womens-1", "new-drops"], entries: 35, desc: "Boxy cropped fit with centered badge print.", sizes: ["XS", "S", "M", "L", "XL"] },
    { slug: "womens-shop-crew", name: "Women's Shop Crewneck", price: 58, type: "Women's", image: IMG.hoodie, cols: ["womens-1", "signature-collection"], entries: 70, desc: "Relaxed fleece crew, cropped hem, embroidered arc.", sizes: ["XS", "S", "M", "L", "XL"] },
    { slug: "timberline-flannel", name: "Timberline Flannel", price: 89, type: "Flannel", image: IMG.flannel, cols: ["dixxon-flannels", "featured"], entries: 120, desc: "Heavyweight brushed plaid with pearl snaps.", colors: ["Red Timber", "Ember Plaid"] },
    { slug: "backroad-flannel", name: "Backroad Flannel", price: 89, type: "Flannel", image: IMG.flannel, cols: ["dixxon-flannels", "new-drops"], entries: 120, desc: "Midweight flannel with hidden phone pocket.", colors: ["Red Timber", "Charcoal Plaid"] },
    { slug: "aio-waterless-spray", name: "All-In-One Waterless Spray", price: 24, type: "Vehicle Care", image: IMG.spray, cols: ["ecoclean-aio-spray", "featured"], entries: 25, desc: "Wash, gloss and protect in one pass. 24 oz.", colors: ["24 oz"], sizes: ["Single", "2-Pack", "Gallon Refill"], tag: "Best Seller" },
    { slug: "microfiber-kit", name: "Shop Microfiber Kit", price: 18, type: "Vehicle Care", image: IMG.spray, cols: ["ecoclean-aio-spray"], entries: 15, desc: "Six edgeless 400 GSM towels in a zip pouch.", colors: ["Ember"], sizes: ["6-Pack"] },
    { slug: "crew-starter-bundle", name: "Crew Starter Bundle", price: 99, type: "Bundle", image: IMG.hoodie, cols: ["bundles", "featured"], entries: 250, desc: "Ember Hoodie, Badge Tee and Snapback. Stacked entries.", compareAt: 142, tag: "Bundle" },
    { slug: "detail-day-bundle", name: "Detail Day Bundle", price: 49, type: "Bundle", image: IMG.spray, cols: ["bundles", "ecoclean-aio-spray"], entries: 120, desc: "Two AIO sprays, microfiber kit and a shop hat.", compareAt: 78, sizes: ["One Size"], tag: "Bundle" },
    { slug: "full-send-bundle", name: "Full Send Bundle", price: 189, type: "Bundle", image: IMG.flannel, cols: ["bundles", "newest-crb-designs"], entries: 600, desc: "Flannel, Zip Hoodie, two tees and a cap.", compareAt: 268, tag: "Bundle" },
  ];

  const quick = [
    { key: "bronze", name: "Bronze", price: 10, entries: 25, perks: ["25 entries, current build only"] },
    { key: "silver", name: "Silver", price: 25, entries: 100, perks: ["100 entries", "Digital wallpaper pack"] },
    { key: "gold", name: "Gold", price: 50, entries: 300, perks: ["300 entries", "Sticker sheet"] },
    { key: "platinum", name: "Platinum", price: 250, entries: 2500, perks: ["2,500 entries", "Signature tee", "Shop tour invite"] },
  ];

  for (const t of quick) {
    products.push({
      slug: `quick-entries-${t.key}`,
      name: `${t.name} Quick Entry Pack`,
      price: t.price,
      type: "Quick Entries",
      image: IMG.hero,
      cols: ["quickentries"],
      entries: t.entries,
      desc: `One-time pack: ${t.perks.join(", ")}. Entries credit to the active giveaway on payment.`,
      colors: ["Digital"],
      sizes: ["One-time"],
      tag: t.name,
      isQuickEntry: true,
    });
  }

  const memberDefs: { tier: MembershipTier; name: string; price: number; entries: number; discount: number; multiplier: number; perks: string[]; color: string }[] = [
    { tier: MembershipTier.BRONZE, name: "Bronze", price: 9.97, entries: 20, discount: 10, multiplier: 1, perks: ["20 auto entries / month", "10% off apparel"], color: "hsl(26 50% 45%)" },
    { tier: MembershipTier.SILVER, name: "Silver", price: 19.97, entries: 60, discount: 15, multiplier: 1.25, perks: ["60 auto entries / month", "15% off apparel", "Early drop access"], color: "hsl(210 6% 62%)" },
    { tier: MembershipTier.GOLD, name: "Gold", price: 39.97, entries: 150, discount: 20, multiplier: 1.5, perks: ["150 auto entries / month", "20% off apparel", "Members-only colorways"], color: "hsl(42 70% 50%)" },
    { tier: MembershipTier.PLATINUM, name: "Platinum", price: 149.97, entries: 1000, discount: 30, multiplier: 2, perks: ["1,000 auto entries / month", "30% off", "Build-night livestream seat"], color: "hsl(38 52% 52%)" },
  ];

  for (const t of memberDefs) {
    await prisma.membershipPlan.create({
      data: {
        tier: t.tier,
        name: t.name,
        priceCents: Math.round(t.price * 100),
        monthlyEntries: t.entries,
        discountPercent: t.discount,
        multiplier: t.multiplier,
        perks: t.perks,
        color: t.color,
      },
    });
    products.push({
      slug: `membership-${t.name.toLowerCase()}`,
      name: `${t.name} Crew Membership`,
      price: t.price,
      type: "Membership",
      image: IMG.modern,
      cols: ["membership"],
      entries: t.entries,
      desc: `Monthly tier: ${t.perks.join(", ")}.`,
      colors: ["Monthly"],
      sizes: ["Monthly"],
      tag: t.name,
      isMembership: true,
      membershipTier: t.tier,
    });
  }

  const DETAILS: Record<string, string[]> = {
    "T-Shirt": ["Heavyweight garment-dyed cotton", "Screen-printed in small batches", "Relaxed shop fit"],
    Hoodie: ["Brushed fleece interior", "Embroidered C&B detailing", "Kangaroo pocket"],
    Hat: ["Woven C&B badge", "Adjustable closure", "One size fits most"],
    Tank: ["Lightweight slub cotton", "Chest badge print", "Built for hot bays"],
    "Women's": ["Cut for the women who build", "Soft-hand cotton blend", "Badge print"],
    Flannel: ["Heavyweight brushed plaid", "Pearl snap closures", "Chest pocket"],
    "Vehicle Care": ["Safe on paint, glass and trim", "Streak-free finish", "Made for the shop wall"],
    Bundle: ["Stacked bonus entries", "Priced below buying separately", "Ships together"],
    "Quick Entries": ["Credits to the active giveaway on payment", "One-time pack, no subscription", "Shows in My Entries"],
    Membership: ["Entries credited every month", "Cancel anytime from your account", "Tier perks apply to purchases"],
  };

  for (const p of products) {
    const product = await prisma.product.create({
      data: {
        slug: p.slug,
        name: p.name,
        description: p.desc,
        priceCents: Math.round(p.price * 100),
        compareAtCents: p.compareAt ? Math.round(p.compareAt * 100) : null,
        image: p.image,
        gallery: [p.image, IMG.badge, IMG.engine],
        details: DETAILS[p.type] ?? [],
        type: p.type,
        tag: p.tag,
        colors: p.colors ?? ["Shop Black", "Burnt Ember", "Bone"],
        sizes: p.sizes ?? APP,
        entryValue: p.entries,
        isQuickEntry: p.isQuickEntry ?? false,
        isMembership: p.isMembership ?? false,
        membershipTier: p.membershipTier,
        inventory: 100,
      },
    });

    const colSlugs = ["all-products", ...p.cols];
    for (const slug of colSlugs) {
      const col = await prisma.collection.findUnique({ where: { slug } });
      if (col) {
        await prisma.productCollection.create({
          data: { productId: product.id, collectionId: col.id },
        });
      }
    }
  }

  // Keep draw in the future relative to "today" for demos/countdowns
  const ends = new Date(Date.now() + 1000 * 60 * 60 * 24 * 45);
  const multEnds = new Date(Date.now() + 1000 * 60 * 60 * 24 * 14);

  const giveaway = await prisma.giveaway.create({
    data: {
      slug: "ccg9-giveaway",
      code: "CCG9",
      title: "CCG9 Custom Mega Cab",
      subtitle: "Matte black. Bronze wheels. Built in the bay.",
      description:
        "Wear the badge, back the shop, and get a shot at the truck we spent the season building. Every qualifying purchase earns giveaway entries. NO PURCHASE NECESSARY — free AMOE entries have equal dignity with paid entries.",
      vehicle: "2025 Heavy Duty Mega Cab — Matte Black / Bronze",
      image: IMG.hero,
      gallery: [IMG.engine, IMG.modern],
      highlights: ["Truck: 2025 Heavy Duty Mega Cab", "Finish: Matte black", "Wheels: Bronze", "Built: In the C&B bay", "Draw: Independent third party"],
      status: GiveawayStatus.ACTIVE,
      startsAt: new Date("2026-03-01T00:00:00Z"),
      endsAt: ends,
      drawAt: ends,
      multiplier: 20,
      multiplierLabel: "20X Launch Multiplier",
      multiplierEndsAt: multEnds,
      officialRules: `OFFICIAL RULES — C&B GARAGE CUSTOM BUILDS CCG9 GIVEAWAY (PLACEHOLDER FOR COUNSEL)

Informed by Competition Bureau of Canada promotional-contest guidance (disclose prize value/number, material odds factors, purchase necessity, accessible rules without purchase) and Canadian skill-testing practice. Final legal classification and jurisdictional authorization require independent counsel review before any live contest.

1. NO PURCHASE NECESSARY TO ENTER OR WIN. A PURCHASE WILL NOT INCREASE YOUR CHANCES OF WINNING. Free alternate method of entry (AMOE) is available at /amoe and is disclosed on the homepage, product pages, giveaway pages, and footer. Contest information is accessible without making a purchase.

2. ELIGIBILITY: To be confirmed with counsel for each jurisdiction of operation (Canada / US). Placeholder for demo: 18+ (or age of majority), void where prohibited. Québec and other provincial requirements (including French-language rules where applicable) require separate review.

3. HOW TO ENTER (equal dignity):
   (a) Purchase eligible merchandise or entry packs during the Entry Period — entries credit automatically on payment confirmation;
   (b) Free AMOE online form or mail-in as described at /amoe.
   Paid and free entries share one Entry ledger and are exported together for the third-party draw. Site-wide purchase multipliers do not apply to free AMOE entries.

4. CHANCES OF WINNING: Odds depend on the total number of eligible entry units received (paid + free). Approximate prize retail value (ARV) and any regional prize allocation must be disclosed before launch (Competition Bureau disclosure themes).

5. SKILL-TESTING QUESTION: Before prize confirmation, the selected entrant must correctly answer a mathematical skill-testing question without assistance (e.g. "What is 5 + 3?"). Incorrect answers may void the selection per final rules.

6. DRAW: One winner selected at random from all eligible entries by an independent third party using the combined export. Prizes should be distributed within a reasonable period after confirmation.

7. PRIZE: Custom truck build as described on the Current Giveaway page. ARV: PLACEHOLDER — confirm with counsel and disclose before advertising.

8. PRIVACY: Entrant data is used to administer the contest and fulfill legal obligations. Marketing consent is optional and separate from entry (see OPC meaningful-consent guidance).

9. This document is a PLACEHOLDER. No live contest is authorized by this demo alone.`,
      skillQuestion: "What is 5 + 3?",
      skillAnswer: "8",
    },
  });

  await prisma.faq.createMany({ data: FAQ_DEFAULTS.map((f, i) => ({ ...f, sortOrder: i + 1 })) });
  await prisma.review.createMany({ data: REVIEW_DEFAULTS.map((r, i) => ({ ...r, sortOrder: i + 1 })) });
  await prisma.policy.createMany({ data: POLICY_DEFAULTS });

  const winners = [
    { slug: "ccg1-1977-chevrolet-custom-deluxe", code: "CCG1", title: "1977 Chevrolet Custom Deluxe", vehicle: "1977 C10 Custom Deluxe", winnerName: "Dale R.", town: "Abilene, TX", drawnAt: "Feb 2026", image: IMG.c10, story: "The build that started the garage.", specs: [["Engine", "383 stroker"], ["Trans", "700R4"], ["Paint", "Cream over burnt orange"]] },
    { slug: "ccg2-winner", code: "CCG2", title: "Square Body Candy", vehicle: "1985 K10 Lowered", winnerName: "Marisol T.", town: "Fresno, CA", drawnAt: "Mar 2026", image: IMG.red, story: "A square body on the ground with modern power.", specs: [["Engine", "LS3 swap"], ["Paint", "Candy apple red"]] },
    { slug: "ccg3-2025-gmc-denali", code: "CCG3", title: "2025 GMC Denali", vehicle: "2025 Sierra 2500 Denali", winnerName: "Trent W.", town: "Billings, MT", drawnAt: "Apr 2026", image: IMG.modern, story: "Factory luxury, shop-level stance.", specs: [["Engine", "6.6L Duramax"], ["Lift", "4.5 in"]] },
    { slug: "ccg4-2025-ram-mega-cab-winner", code: "CCG4", title: "2025 Mega Cab Build", vehicle: "2025 Heavy Duty Mega Cab", winnerName: "Andre P.", town: "Shreveport, LA", drawnAt: "May 2026", image: IMG.hero, story: "The truck from the hero shot.", specs: [["Engine", "6.7L diesel"], ["Finish", "Matte black wrap"]] },
    { slug: "ccg5-winner", code: "CCG5", title: "Pearl Night Cruiser", vehicle: "Full-size pickup, pearl white", winnerName: "Kayla M.", town: "Tulsa, OK", drawnAt: "Jun 2026", image: IMG.white, story: "A street truck built for night drives.", specs: [["Engine", "6.2L V8"], ["Stance", "2/4 drop"]] },
    { slug: "ccg6-winner", code: "CCG6", title: "Turbo Restomod", vehicle: "1979 Short Bed", winnerName: "Josh L.", town: "Knoxville, TN", drawnAt: "Jul 2026", image: IMG.engine, story: "Our first turbo build — reason the turbo is in the logo.", specs: [["Power", "640 whp (est.)"], ["Fuel", "E85 flex"]] },
    { slug: "ccg7-winner", code: "CCG7", title: "Desert Two-Tone", vehicle: "1977 Chevy Stepside", winnerName: "Ruben G.", town: "Las Cruces, NM", drawnAt: "Aug 2026", image: IMG.c10, story: "A second take on the classic two-tone.", specs: [["Engine", "LQ4 swap"], ["Suspension", "Air ride"]] },
  ];

  let i = 0;
  for (const w of winners) {
    await prisma.pastWinner.create({
      data: { ...w, specs: w.specs, sortOrder: i++, giveawayId: null },
    });
  }

  // Demo data so the admin ledger, AMOE queue, orders and draw all have something real to work with
  const demoHash = await bcrypt.hash("demo1234", 10);
  const people = [
    { name: "Jordan Blake", email: "jordan.blake@example.com" },
    { name: "Priya Nair", email: "priya.nair@example.com" },
    { name: "Sam Tremblay", email: "sam.tremblay@example.com" },
    { name: "Morgan Reid", email: "morgan.reid@example.com" },
    { name: "Casey Dunphy", email: "casey.dunphy@example.com" },
    { name: "Riley Hollett", email: "riley.hollett@example.com" },
  ];
  const demoUsers: Record<string, { id: string; name: string | null; email: string }> = {};
  for (const p of people) {
    demoUsers[p.email] = await prisma.user.create({
      data: { email: p.email, name: p.name, passwordHash: demoHash, role: Role.CUSTOMER },
    });
  }
  const u = (email: string) => demoUsers[email];

  async function demoOrder(
    user: { id: string; name: string | null; email: string },
    lines: { slug: string; qty: number }[],
    status: "PAID" | "FULFILLED" | "PENDING",
    mult: number,
  ) {
    const prods = await prisma.product.findMany({ where: { slug: { in: lines.map((l) => l.slug) } } });
    const total = lines.reduce((s, l) => s + (prods.find((p) => p.slug === l.slug)?.priceCents ?? 0) * l.qty, 0);
    const order = await prisma.order.create({
      data: {
        userId: user.id,
        email: user.email,
        status,
        subtotalCents: total,
        totalCents: total,
        demoCheckout: true,
        items: {
          create: lines.map((l) => {
            const p = prods.find((x) => x.slug === l.slug)!;
            return { productId: p.id, name: p.name, color: p.colors[0], size: p.sizes[0], quantity: l.qty, unitCents: p.priceCents, entryValue: p.entryValue };
          }),
        },
      },
    });
    if (status !== "PENDING") {
      for (const l of lines) {
        const p = prods.find((x) => x.slug === l.slug)!;
        if (p.entryValue <= 0) continue;
        await prisma.entry.create({
          data: {
            giveawayId: giveaway.id,
            userId: user.id,
            email: user.email,
            fullName: user.name,
            quantity: Math.round(p.entryValue * l.qty * mult),
            source: p.isQuickEntry ? EntrySource.QUICK_ENTRY : EntrySource.PURCHASE,
            orderId: order.id,
            note: `${p.name} ×${l.qty}; mult ${mult}x`,
          },
        });
      }
    }
    return order;
  }

  const firstTee = (await prisma.product.findFirst({ where: { isQuickEntry: false, isMembership: false, entryValue: { gt: 0 } }, orderBy: { name: "asc" } }))!;
  const secondItem = (await prisma.product.findFirst({ where: { isQuickEntry: false, isMembership: false, entryValue: { gt: 0 }, id: { not: firstTee.id } }, orderBy: { name: "desc" } }))!;

  await demoOrder(u("jordan.blake@example.com"), [{ slug: firstTee.slug, qty: 2 }], "FULFILLED", 20);
  await demoOrder(u("priya.nair@example.com"), [{ slug: "quick-entries-gold", qty: 1 }], "PAID", 20);
  await demoOrder(u("sam.tremblay@example.com"), [{ slug: secondItem.slug, qty: 1 }, { slug: "quick-entries-bronze", qty: 1 }], "PAID", 20);
  await demoOrder(u("morgan.reid@example.com"), [{ slug: firstTee.slug, qty: 1 }], "PENDING", 20);

  await prisma.entry.createMany({
    data: [
      { giveawayId: giveaway.id, userId: crew.id, email: crew.email, fullName: crew.name, quantity: 40, source: EntrySource.PURCHASE, note: "Demo seed: Badge Tee" },
      { giveawayId: giveaway.id, userId: crew.id, email: crew.email, fullName: crew.name, quantity: 1, source: EntrySource.AMOE_FORM, note: "Free AMOE (form) — equal dignity with paid entries" },
      { giveawayId: giveaway.id, userId: admin.id, email: admin.email, fullName: admin.name, quantity: 100, source: EntrySource.QUICK_ENTRY, note: "Demo seed: staff test purchase (excluded from draw by default)" },
      { giveawayId: giveaway.id, userId: u("casey.dunphy@example.com").id, email: "casey.dunphy@example.com", fullName: "Casey Dunphy", quantity: 1, source: EntrySource.AMOE_FORM, note: "Free AMOE (form) — equal dignity with paid entries" },
      { giveawayId: giveaway.id, userId: u("riley.hollett@example.com").id, email: "riley.hollett@example.com", fullName: "Riley Hollett", quantity: 1, source: EntrySource.AMOE_MAIL, note: "Free AMOE (mail) — equal dignity with paid entries" },
      { giveawayId: giveaway.id, userId: u("riley.hollett@example.com").id, email: "riley.hollett@example.com", fullName: "Riley Hollett", quantity: 60, source: EntrySource.MEMBERSHIP, note: "Membership monthly credit" },
    ],
  });

  const silver = await prisma.membershipPlan.findUnique({ where: { tier: MembershipTier.SILVER } });
  if (silver) {
    const renews = new Date();
    renews.setMonth(renews.getMonth() + 1);
    await prisma.membership.create({
      data: { userId: u("riley.hollett@example.com").id, planId: silver.id, status: "active", renewsAt: renews, lastCreditedAt: new Date() },
    });
  }

  await prisma.amoeRequest.createMany({
    data: [
      { giveawayId: giveaway.id, method: "mail", fullName: "Taylor Fudge", email: "taylor.fudge@example.com", address1: "12 Water St", city: "St. John's", region: "NL", postalCode: "A1C 1A1", country: "CA", status: "pending", notes: "Mail-in recorded. Entry credited when mail is verified by admin." },
      { giveawayId: giveaway.id, method: "mail", fullName: "Chris Pardy", email: "chris.pardy@example.com", address1: "88 Kenmount Rd", city: "Mount Pearl", region: "NL", postalCode: "A1N 1X1", country: "CA", status: "pending", notes: "Mail-in recorded. Entry credited when mail is verified by admin." },
    ],
  });

  await prisma.siteSetting.createMany({
    data: [
      { key: "site_name", value: "C&B Garage Custom Builds" },
      { key: "amoe_mail_address", value: "C&B Garage Custom Builds — AMOE\nPO Box 0000\nYour City, ST 00000" },
      { key: "compliance_banner", value: "NO PURCHASE NECESSARY. Free alternate method of entry available. A purchase will not increase your chances of winning." },
    ],
  });

  console.log("Seeded C&B Garage. Admin:", admin.email, "Crew:", crew.email, "Giveaway:", giveaway.code);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
