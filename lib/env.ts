import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  // An empty value counts as unset.
  emptyStringAsUndefined: true,
  server: {
    AI_GATEWAY_API_KEY: z.string().min(1),
  },
  runtimeEnv: {
    AI_GATEWAY_API_KEY: process.env.AI_GATEWAY_API_KEY,
  },
});
