"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { changePasswordSchema } from "@/schemas/changePasswordSchema";
import ErrorMessage from "@/app/_components/ui/ErrorMessage";
import PagesTitle from "@/app/_components/ui/PagesTitle";
import Input from "@/app/_components/ui/Input";
import z from "zod";
import { ShieldCheck, CheckCircle2, KeyRound, EyeOff, Eye } from "lucide-react";

type ShowPasswordState = {
  current: boolean;
  new: boolean;
  confirm: boolean;
};

type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;

const Page = () => {
  const [showPassword, setShowPassword] = useState<ShowPasswordState>({
    current: false,
    new: false,
    confirm: false,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
  });

  const onSubmit = async (formData: ChangePasswordFormData) => {
    try {
      const res = await fetch("/api/auth/changePassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.add({
          type: "error",
          description: data.message || "Change password failed",
        });
        return;
      }

      toast.add({ type: "success", description: data.message });
      reset();
      setShowPassword({
        current: false,
        new: false,
        confirm: false,
      });
    } catch (error) {
      console.error(error);
      toast.add({
        type: "error",
        description: "Something went wrong!",
      });
    }
  };

  const passwordTips = [
    "Use at least 8 characters",
    "Include a mix of letters, numbers and symbols",
    "Avoid using personal information",
    "Don't use common passwords",
  ];

  return (
    <div className="space-y-4 pb-4">
      {/* Page Header */}
      <PagesTitle
        title="Change Password"
        description="Update your account password for better security."
      />

      {/* Main Content */}
      <section className="flex gap-6">
        {/* Password Form */}
        <div className="flex-1 h-fit rounded-2xl border bg-card p-4 shadow-sm sm:p-7">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Current Password */}
            <div>
              <label htmlFor="current-password" className="text-sm font-medium">
                Current Password <span className="text-destructive">*</span>
              </label>

              <div className="flex items-center">
                <Input
                  id="current-password"
                  type={showPassword.current ? "text" : "password"}
                  placeholder="Enter your current password"
                  {...register("currentPassword")}
                />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    setShowPassword((prev) => ({
                      ...prev,
                      current: !prev.current,
                    }))
                  }
                >
                  {showPassword.current ? <EyeOff /> : <Eye />}
                </Button>
              </div>

              {errors.currentPassword && (
                <ErrorMessage>{errors.currentPassword.message}</ErrorMessage>
              )}
            </div>

            {/* New Password */}
            <div>
              <label htmlFor="new-password" className="text-sm font-medium">
                New Password <span className="text-destructive">*</span>
              </label>

              <div className="flex items-center">
                <Input
                  id="new-password"
                  type={showPassword.new ? "text" : "password"}
                  placeholder="Enter your new password"
                  {...register("newPassword")}
                />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    setShowPassword((prev) => ({
                      ...prev,
                      new: !prev.new,
                    }))
                  }
                >
                  {showPassword.new ? <EyeOff /> : <Eye />}
                </Button>
              </div>

              {errors.newPassword && (
                <ErrorMessage>{errors.newPassword.message}</ErrorMessage>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirm-password" className="text-sm font-medium">
                Confirm Password <span className="text-destructive">*</span>
              </label>

              <div className="flex items-center">
                <Input
                  id="confirm-password"
                  type={showPassword.confirm ? "text" : "password"}
                  placeholder="Confirm your new password"
                  {...register("confirmPassword")}
                />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() =>
                    setShowPassword((prev) => ({
                      ...prev,
                      confirm: !prev.confirm,
                    }))
                  }
                >
                  {showPassword.confirm ? <EyeOff /> : <Eye />}
                </Button>
              </div>

              {errors.confirmPassword && (
                <ErrorMessage>{errors.confirmPassword.message}</ErrorMessage>
              )}
            </div>

            <Button
              disabled={isSubmitting}
              type="submit"
              className="w-full rounded-md"
            >
              {isSubmitting ? "Changing Password..." : "Change Password"}
            </Button>
          </form>
        </div>

        {/* Password Tips */}
        <aside className="hidden lg:block max-w-sm rounded-2xl border border-emerald-100 bg-emerald-50/80 p-6 dark:border-emerald-900 dark:bg-emerald-950/30">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-accent/25 text-accent">
            <ShieldCheck size={38} />
          </div>

          <h2 className="text-xl font-bold text-emerald-950 dark:text-emerald-100">
            Password Tips
          </h2>

          <div className="my-4 w-full h-1.5 bg-primary rounded" />

          <div className="space-y-5">
            {passwordTips.map((tip) => (
              <div key={tip} className="flex items-start gap-2">
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-emerald-700"
                />

                <p className="text-sm leading-6 text-foreground">{tip}</p>
              </div>
            ))}
          </div>

          {/* Security Note */}
          <div className="mt-7 rounded-xl border border-emerald-200 bg-white/70 p-4 dark:border-emerald-900 dark:bg-background/50">
            <div className="flex items-center gap-2 font-semibold text-emerald-900 dark:text-emerald-300">
              <KeyRound size={18} />
              Security Note
            </div>

            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Never share your password with anyone. Anirban Business Fund will
              never ask for your password.
            </p>
          </div>
        </aside>
      </section>
    </div>
  );
};

export default Page;
