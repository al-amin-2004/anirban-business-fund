import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthUser } from "@/helpers/getUser";
import { UserProvider } from "@/providers/UserContext";
import { AccountProvider } from "@/providers/AccountContext";
import { SidebarProvider } from "@/providers/SidebarContext";
import ProfileSidebar from "../_components/shared/ProfileSidebar";
import ProfileHeader from "../_components/shared/ProfileHeader";

export const metadata: Metadata = {
  alternates: {
    canonical: "/profile",
    languages: { en: "/en", bn: "/bn" },
  },
  title: "Profile",
  description: "User profile page",
  robots: { index: false, follow: false },
};

export default async function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const auth = await getAuthUser();

  if (!auth.success) redirect("/signin");

  return (
    <UserProvider>
      <AccountProvider>
        <SidebarProvider>
          <main className="h-screen flex overflow-hidden" aria-hidden={false}>
            <ProfileSidebar />

            <div className="flex-1 overflow-y-scroll">
              <ProfileHeader
                authInfo={{
                  fullName: auth.fullName ?? "",
                  role: auth.role ?? "",
                }}
              />
              <section className="px-4 sm:px-6 lg:px-14">{children}</section>
            </div>
          </main>
        </SidebarProvider>
      </AccountProvider>
    </UserProvider>
  );
}
