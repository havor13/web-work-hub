import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";

export const metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="mx-auto w-full max-w-[1000px] px-6 py-8">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <Link href="/admin" className="font-display text-xl font-bold text-white">
          Web Work Hub · Admin
        </Link>
        <div className="flex items-center gap-5 text-[15px]">
          <Link href="/" className="text-muted hover:text-white">
            View site
          </Link>
          <form action={logout}>
            <button type="submit" className="rounded-md border border-line px-3 py-1.5 text-sm hover:border-[#5a6270]">
              Sign out
            </button>
          </form>
        </div>
      </header>
      {children}
    </div>
  );
}
