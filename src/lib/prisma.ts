let PrismaClientClass: any;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const prismaModule = require('@prisma/client');
  PrismaClientClass = prismaModule.PrismaClient;
} catch (e) {
  console.warn('PrismaClient not found during build phase, using fallback');
  PrismaClientClass = class DummyPrismaClient {};
}

const globalForPrisma = globalThis as unknown as {
  prisma: any;
};

export const prisma: any =
  globalForPrisma.prisma ??
  (PrismaClientClass
    ? new PrismaClientClass({
        log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
      })
    : ({} as any));

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

