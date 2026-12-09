import type { z } from "zod";
import type { createTradeSchema } from "./createTradeSchema";

/** Values of the create-trade form after validation. */
export type CreateTradeFormValues = z.infer<typeof createTradeSchema>;
