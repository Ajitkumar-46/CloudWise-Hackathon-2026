import { PrismaClient } from "@prisma/client";

/**
 * Separated Prisma ORM singleton for Next.js App Router.
 * Reuses a single PrismaClient instance during development hot reloads
 * to avoid exhausting Neon PostgreSQL free-tier connections.
 *
 * Database queries are kept in server-side data-access helpers (Phase 4).
 */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export function getPrismaClient(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({
      log:
        process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
    });
  }
  return globalForPrisma.prisma;
}

export const db = process.env.DATABASE_URL ? getPrismaClient() : null;
