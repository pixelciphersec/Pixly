import { z } from "zod";

export const updateProfileSchema = z.object({
  name: z.string().min(2).max(50).optional(),
  username: z.string().min(3).max(20).optional(),
  bio: z.string().max(150).optional(),
  avatar: z.string().url().optional(),
});