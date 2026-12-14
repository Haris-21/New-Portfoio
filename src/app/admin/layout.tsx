import type { Metadata } from "next";
import { auth } from "@/auth";
import { AdminSidebar } from "@/components/admin/admin-sidebar";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s | Admin",
  },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // No session means this is the /admin/login page rendering (every other
  // /admin/* route is already gated by middleware, which redirects
  // unauthenticated requests before they ever reach this layout). Render
  // it standalone, without the dashboard chrome.
  if (!session) return <>{children}</>;

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar userEmail={session.user?.email ?? ""} />
      <div className="flex-1 md:pl-64">
        <main className="mx-auto max-w-5xl px-6 py-8 sm:px-10">{children}</main>
      </div>
    </div>
  );
}
