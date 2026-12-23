import { z } from "zod";
import { passwordValidation } from "./commonSchema";

export const resetPasswordSchema = z
  .object({
    newPassword: passwordValidation,
    confirmPassword: passwordValidation,
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const changePasswordSchema = resetPasswordSchema
  .extend({
    currentPassword: z.string().min(1, "Current password is required"),
  })
  .superRefine((data, ctx) => {
    if (data.newPassword === data.currentPassword) {
      ctx.addIssue({
        code: "custom",
        message: "New password must be different from current password",
        path: ["newPassword"],
      });
    }
  });
