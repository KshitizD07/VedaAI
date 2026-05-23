import { router, publicProcedure } from "./trpc";

export const createContext = async (opts: any) => {
  return {
    req: opts.req,
    res: opts.res,
    user: { _id: "guest-user", name: "Guest User", email: "guest@example.com" },
  };
};
