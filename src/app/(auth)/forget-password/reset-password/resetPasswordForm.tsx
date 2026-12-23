"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { resetPasswordSchema } from "@/schemas/changePasswordSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { EyeIcon, EyeOffIcon, UserIcon } from "lucide-react";
import { toast } from "@/components/ui/toast";
import ErrorMessage from "@/app/_components/ui/ErrorMessage";
import z from "zod";
import Input from "@/app/_components/ui/Input";
import {
  AuthCard,
  AuthDescription,
  AuthHeader,
  AuthTitle,
} from "../../_components/ui/AuthCard";

type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;

type ShowPasswordState = {
  newPassword: boolean;
  confirmPassword: boolean;
};

const ResetPasswordForm = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<ShowPasswordState>({
    newPassword: false,
    confirmPassword: false,
  });

  const userId = searchParams.get("userId");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (formData: ResetPasswordFormData) => {
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/forgetPassword/resetPassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, newPassword: formData.newPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.add({
          type: "error",
          description: data.message || "Something Worng!",
        });
      }

      toast.add({ type: "success", description: data.message });
      router.push("/");
    } catch (error) {
      console.error(error);
      toast.add({
        type: "error",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <AuthCard className="mt-24">
      <AuthHeader>
        <div className="inline-flex justify-center items-center size-16 md:size-12 rounded-full mb-4 ring md:ring-0 ring-primary bg-primary/10 text-primary">
          <UserIcon className="size-10 md:size-7" />
        </div>
        <AuthTitle>Create New Password</AuthTitle>
        <AuthDescription>
          Your identity has been verified. Set a new password for your account.
        </AuthDescription>
      </AuthHeader>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* New Password */}
        <div className="space-y-2">
          <label htmlFor="new-password" className="text-sm font-medium">
            New Password
          </label>

          <div className="relative">
            <Input
              id="new-password"
              type={showPassword.newPassword ? "text" : "password"}
              placeholder="Create a password"
              {...register("newPassword")}
              className="h-11 w-full"
            />
            <button
              type="button"
              onClick={() =>
                setShowPassword((prev) => ({
                  ...prev,
                  newPassword: !prev.newPassword,
                }))
              }
              className="absolute inset-y-0 right-0 pr-3 text-gray-500 md:hover:text-gray-300 transition-colors"
            >
              {showPassword.newPassword ? (
                <EyeOffIcon size={18} />
              ) : (
                <EyeIcon size={18} />
              )}
            </button>
          </div>
          {errors.newPassword && (
            <ErrorMessage>{errors.newPassword.message}</ErrorMessage>
          )}
        </div>

        {/* Confirm New Password */}
        <div className="space-y-2">
          <label htmlFor="confirm-password" className="text-sm font-medium">
            Confirm New Password
          </label>

          <div className="relative">
            <Input
              id="confirm-password"
              type={showPassword.confirmPassword ? "text" : "password"}
              placeholder="Confirm new password"
              {...register("confirmPassword")}
              className="h-11 w-full"
            />
            <button
              type="button"
              onClick={() =>
                setShowPassword((prev) => ({
                  ...prev,
                  confirmPassword: !prev.confirmPassword,
                }))
              }
              className="absolute inset-y-0 right-0 pr-3 text-gray-500 md:hover:text-gray-300 transition-colors"
            >
              {showPassword.confirmPassword ? (
                <EyeOffIcon size={18} />
              ) : (
                <EyeIcon size={18} />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <ErrorMessage>{errors.confirmPassword.message}</ErrorMessage>
          )}
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isLoading || isSubmitting}
          className="w-full rounded md:rounded-md"
        >
          {isLoading ? "Updating Password..." : "Reset Password"}
        </Button>
      </form>
    </AuthCard>
  );
};

export default ResetPasswordForm;
