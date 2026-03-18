import { z } from "zod";

export function validateEmail(email: string): boolean {
  const schema = z.string().email();
  return schema.safeParse(email).success;
}

export function validateUrl(url: string): boolean {
  const schema = z.string().url();
  return schema.safeParse(url).success;
}

export const createUserSchema = (minAge = 0) =>
  z.object({
    name: z.string().min(1),
    email: z.string().email(),
    age: z.number().int().min(minAge),
  });
