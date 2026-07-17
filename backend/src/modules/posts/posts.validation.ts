import { z } from "zod";

export const createPostSchema = z.object({
  caption: z.string().max(500).optional(),
  imageUrl: z.string().url(),
});