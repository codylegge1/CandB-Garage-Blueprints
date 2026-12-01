-- AlterTable
ALTER TABLE "Collection" ADD COLUMN     "active" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "image" TEXT;

-- AlterTable
ALTER TABLE "Giveaway" ADD COLUMN     "gallery" TEXT[],
ADD COLUMN     "highlights" TEXT[],
ADD COLUMN     "prizeValue" TEXT;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "details" TEXT[],
ADD COLUMN     "sortOrder" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "MediaAsset" (
    "id" TEXT NOT NULL,
    "filename" TEXT NOT NULL,
    "mime" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "data" BYTEA NOT NULL,
    "createdBy" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MediaAsset_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Faq" (
    "id" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Faq_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Review" (
    "id" TEXT NOT NULL,
    "quote" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "item" TEXT,
    "rating" INTEGER NOT NULL DEFAULT 5,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "active" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Policy" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "body" TEXT NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Policy_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MediaAsset_createdAt_idx" ON "MediaAsset"("createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Policy_slug_key" ON "Policy"("slug");


-- Default content so existing sites keep their FAQ, reviews and policy pages
INSERT INTO "Faq" ("id","question","answer","sortOrder") VALUES ('faq_seed_1', 'Do I need to buy something to enter?', 'NO. No purchase is necessary. Free alternate method of entry (AMOE) is available at /amoe. Paid and free entries share the same exportable ledger for the third-party draw.', 1);
INSERT INTO "Faq" ("id","question","answer","sortOrder") VALUES ('faq_seed_2', 'How do shop-to-enter entries work?', 'Every eligible product carries an entry value. On successful payment (or demo checkout), entries are credited to the active giveaway, with any active site-wide multiplier applied.', 2);
INSERT INTO "Faq" ("id","question","answer","sortOrder") VALUES ('faq_seed_3', 'Are free entries treated the same as paid?', 'Yes. Free AMOE entries have equal dignity with paid entries and are exported together for the draw.', 3);
INSERT INTO "Faq" ("id","question","answer","sortOrder") VALUES ('faq_seed_4', 'Where are the Official Rules?', 'Official Rules are at /rules and linked from every giveaway page, the footer, and product pages with entry badges.', 4);
INSERT INTO "Review" ("id","quote","author","item","sortOrder") VALUES ('review_seed_1', 'Heaviest tee I own. Washed it twenty times and the badge still looks new.', 'Cody H.', 'Badge Tee', 1);
INSERT INTO "Review" ("id","quote","author","item","sortOrder") VALUES ('review_seed_2', 'The Ember hoodie is the color of a hot exhaust manifold. Exactly what I wanted.', 'Brianna S.', 'Ember Hoodie', 2);
INSERT INTO "Review" ("id","quote","author","item","sortOrder") VALUES ('review_seed_3', 'The AIO spray took road film off my bumper with one wipe.', 'Luis V.', 'AIO Spray', 3);
INSERT INTO "Review" ("id","quote","author","item","sortOrder") VALUES ('review_seed_4', 'Flannel fits like it was cut for somebody who actually works.', 'Hank D.', 'Timberline Flannel', 4);
INSERT INTO "Policy" ("id","slug","title","body","updatedAt") VALUES ('policy_seed_contact', 'contact', 'Contact', 'C&B Garage Custom Builds — reach the shop via the contact channels published at launch.

For contest questions, see Official Rules and AMOE pages first.', CURRENT_TIMESTAMP);
INSERT INTO "Policy" ("id","slug","title","body","updatedAt") VALUES ('policy_seed_privacy', 'privacy', 'Privacy Policy', 'We collect account email, order details, and entry records needed to operate shop-to-enter contests.

Entry exports for third-party draws include email and entry source (paid or free).

Final privacy language will be reviewed by counsel before live launch.', CURRENT_TIMESTAMP);
INSERT INTO "Policy" ("id","slug","title","body","updatedAt") VALUES ('policy_seed_refunds', 'refunds', 'Refund Policy', 'Unworn apparel returnable within 30 days of delivery unless marked final sale.

Digital quick-entry packs and memberships follow subscription terms.

Contest entries associated with refunded orders may be voided per Official Rules.', CURRENT_TIMESTAMP);
INSERT INTO "Policy" ("id","slug","title","body","updatedAt") VALUES ('policy_seed_shipping', 'shipping', 'Shipping Policy', 'Orders typically process in 2–4 business days with tracked shipping in the contiguous US.

International shipping availability will be confirmed at launch.', CURRENT_TIMESTAMP);
INSERT INTO "Policy" ("id","slug","title","body","updatedAt") VALUES ('policy_seed_terms', 'terms', 'Terms of Service', 'By using this site you agree to these terms and the Official Rules for any active giveaway.

NO PURCHASE NECESSARY to enter giveaways. Free AMOE available.', CURRENT_TIMESTAMP);
