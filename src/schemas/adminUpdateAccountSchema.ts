import z from "zod";

export const adminUpdateAccountSchema = z.object({
  accName: z
    .string()
    .trim()
    .min(2, "Account name must be at least 2 characters")
    .max(30, "Account name cannot exceed 30 characters"),
  accNumber: z.string().length(10, "Account number must be 10 digits"),

  identification: z.object({
    birthId: z.string().optional(),
    nid: z.string().optional(),
    dateOfBirth: z.string(),
  }),
});
