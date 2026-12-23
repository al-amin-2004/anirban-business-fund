import { Suspense } from "react";
import ResetPasswordForm from "./resetPasswordForm";
import Loader from "@/components/ui/loader";

export default function Page() {
  return (
    <Suspense fallback={<Loader />}>
      <ResetPasswordForm />
    </Suspense>
  );
}
