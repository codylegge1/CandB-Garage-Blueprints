import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function getActiveGiveaway() {
  return prisma.giveaway.findFirst({
    where: { status: "ACTIVE" },
    orderBy: { endsAt: "asc" },
  });
}

export async function getCollections() {
  return prisma.collection.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } });
}

export async function getCollectionBySlug(slug: string) {
  return prisma.collection.findUnique({
    where: { slug },
    include: {
      products: {
        include: { product: true },
      },
    },
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: {
      collections: { include: { collection: true } },
    },
  });
}

export async function getProducts(opts?: { collection?: string; q?: string; take?: number }) {
  const where: Prisma.ProductWhereInput = { active: true };
  if (opts?.q) {
    where.OR = [
      { name: { contains: opts.q, mode: "insensitive" } },
      { description: { contains: opts.q, mode: "insensitive" } },
      { type: { contains: opts.q, mode: "insensitive" } },
    ];
  }
  if (opts?.collection && opts.collection !== "all-products") {
    where.collections = { some: { collection: { slug: opts.collection } } };
  }
  return prisma.product.findMany({
    where,
    take: opts?.take,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
}

export async function getMembershipPlans() {
  return prisma.membershipPlan.findMany({
    where: { active: true },
    orderBy: { priceCents: "asc" },
  });
}

export async function getPastWinners() {
  return prisma.pastWinner.findMany({ orderBy: [{ sortOrder: "asc" }, { code: "desc" }] });
}

export async function getFaqs() {
  return prisma.faq.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { question: "asc" }] });
}

export async function getReviews() {
  return prisma.review.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { author: "asc" }] });
}

export async function getQuickEntryProducts() {
  return prisma.product.findMany({
    where: { isQuickEntry: true, active: true },
    orderBy: { priceCents: "asc" },
  });
}

export async function getMembershipProducts() {
  return prisma.product.findMany({
    where: { isMembership: true, active: true },
    orderBy: { priceCents: "asc" },
  });
}
