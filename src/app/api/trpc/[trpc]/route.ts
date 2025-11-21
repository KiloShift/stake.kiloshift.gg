import { fetchRequestHandler } from "@trpc/server/adapters/fetch";
import type { AnyRouter } from "@trpc/server";

// Mark route as dynamic to prevent static generation during build
export const dynamic = 'force-dynamic';
export const dynamicParams = true;
export const runtime = 'nodejs';

// Lazy-load and cache the router to avoid evaluation during build time
let cachedRouter: AnyRouter | null = null;

async function getRouter(): Promise<AnyRouter> {
  if (!cachedRouter) {
    const { appRouter } = await import("@/server/routers/_app");
    cachedRouter = appRouter as AnyRouter;
  }
  return cachedRouter;
}

const handler = async (req: Request) => {
  const router = await getRouter();
  return fetchRequestHandler({
    endpoint: "/api/trpc",
    req,
    router,
    createContext: () => ({}),
  });
};

export { handler as GET, handler as POST };
