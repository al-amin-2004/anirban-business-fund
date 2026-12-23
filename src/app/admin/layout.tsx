import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthUser } from "@/helpers/getUser";
import { SidebarProvider } from "@/providers/SidebarContext";
import { AllUsersProvider } from "@/providers/AllUsersContext";
import { AllAccountsProvider } from "@/providers/AllAccountsContext";
import { AllTransactionsProvider } from "@/providers/AllTransactionsContext";
import AdminSidebar from "../_components/shared/AdminSidebar";
import AdminHeader from "../_components/shared/AdminHeader";

export const metadata: Metadata = {
  alternates: {
    canonical: "/admin",
    languages: { en: "/en", bn: "/bn" },
  },
  title: "Admin",
  description: "Admin panel",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = await getAuthUser();

  if (!auth.success) redirect("/signin");

  if (auth.role !== "admin") redirect("/");

  return (
    <AllUsersProvider>
      <AllAccountsProvider>
        <AllTransactionsProvider>
          <SidebarProvider>
            <main className="h-screen flex overflow-hidden" aria-hidden={false}>
              <AdminSidebar />

              <div className="flex-1 overflow-y-scroll">
                <AdminHeader />
                <section className="px-4 sm:px-6 lg:px-14">{children}</section>
              </div>
            </main>
          </SidebarProvider>
        </AllTransactionsProvider>
      </AllAccountsProvider>
    </AllUsersProvider>
  );
}
