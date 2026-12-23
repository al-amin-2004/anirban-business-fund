"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { emailValidation } from "@/schemas/commonSchema";
import { Button } from "@/components/ui/button";
import { Key } from "lucide-react";
import { toast } from "@/components/ui/toast";
import z from "zod";
import Link from "next/link";
import Input from "@/app/_components/ui/Input";
import {
  AuthCard,
  AuthDescription,
  AuthFooter,
  AuthHeader,
  AuthTitle,
} from "../_components/ui/AuthCard";

type EmailType = z.infer<typeof emailValidation>;

const ForgetPassword = () => {
  const router = useRouter();
  const [email, setIsEmail] = useState<EmailType>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/forgetPassword", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.add({
          type: "error",
          description: data.message || "Something Worng!",
        });
      } else {
        toast.add({ type: "success", description: data.message });
        router.push(`verification?userId=${data.userId}&type=reset-password`);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <AuthCard className="mt-24">
      <AuthHeader>
        <div className="inline-flex justify-center items-center size-16 md:size-12 rounded-full mb-4 ring md:ring-0 ring-primary bg-primary/10 text-primary">
          <Key className="size-10 md:size-7" />
        </div>
        <AuthTitle>Forget Password</AuthTitle>
        <AuthDescription></AuthDescription>
      </AuthHeader>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email Address
          </label>

          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="h-11 w-full"
            onChange={(e) => setIsEmail(e.target.value)}
          />
        </div>

        {/* Submit */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full rounded md:rounded-md"
        >
          {isLoading ? "Sending OTP..." : "Get OTP"}
        </Button>
      </form>

      <AuthFooter>
        <p className="text-sm text-muted-foreground">
          I Know my password!{" "}
          <Link
            href="/signin"
            className="font-semibold text-primary hover:underline"
          >
            Sign in
          </Link>
        </p>
      </AuthFooter>
    </AuthCard>
  );
};

export default ForgetPassword;
