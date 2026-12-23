"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Home } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  const handleGoBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden  px-5 py-16">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#0b5138]/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-[#0b5138]/5 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-2xl text-center">
        {/* Brand */}
        <Link href="/" className="mb-12 inline-flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-[#0b5138]/20">
            <span className="text-xl font-bold">A</span>
          </div>

          <span className="text-lg font-bold tracking-tight text-primary">
            ANIRBAN BUSINESS FUND
          </span>
        </Link>

        {/* 404 Illustration */}
        <div className="relative mx-auto mb-7 flex w-fit items-center justify-center">
          <span className="select-none text-[120px] font-black leading-none tracking-tighter text-primary/10 sm:text-[180px]">
            404
          </span>
        </div>

        {/* Content */}
        <div className="space-y-4">
          <div className="inline-flex items-center rounded-full border border-border bg-background/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Page Not Found
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#153c2f] sm:text-4xl md:text-5xl">
            Oops! You&apos;ve lost your way.
          </h1>

          <p className="mx-auto max-w-md text-sm leading-7 text-accent sm:text-base">
            The page you&apos;re looking for doesn&apos;t exist or may have been
            moved. Let&apos;s get you back on the right track.
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            onClick={handleGoBack}
            className="border bg-white text-primary transition-all duration-200 hover:border-[#0b5138] hover:bg-[#0b5138]/5 p-5 rounded-xl"
          >
            <ArrowLeft size={17} />
            Go Back
          </Button>

          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0b5138] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0b5138]/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#083e2b] sm:w-auto"
          >
            <Home size={17} />
            Back to Home
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-16 border-t border-[#0b5138]/10 pt-6">
          <p className="text-xs font-medium tracking-wide text-gray-400">
            © {new Date().getFullYear()} Anirban Business Fund. All rights
            reserved.
          </p>
          <p className="mt-2 text-xs text-[#0b5138]/60">
            Building a Fund. Growing Together.
          </p>
        </div>
      </div>
    </main>
  );
}
