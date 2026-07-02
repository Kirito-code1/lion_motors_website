"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/vehicles", label: "Vehicles" },
  { href: "/admin/vehicles/new", label: "+ Add Vehicle" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      <aside className="lg:w-64 shrink-0 border-b lg:border-b-0 lg:border-r border-line bg-steel">
        <div className="px-6 py-6 border-b border-line">
          <p className="eyebrow mb-1">Lion Motors</p>
          <h1 className="font-display uppercase text-xl">Admin Panel</h1>
        </div>
        <nav className="flex lg:flex-col gap-1 p-3 overflow-x-auto">
          {NAV.map((item) => {
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap rounded-sm transition-colors ${
                  active
                    ? "bg-gold text-ink"
                    : "text-paper-dim hover:text-paper hover:bg-steel-2"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 lg:mt-auto">
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2.5 text-sm font-medium text-paper-dim hover:text-rust hover:bg-steel-2 rounded-sm transition-colors"
          >
            Log Out
          </button>
        </div>
        <div className="p-3 border-t border-line">
          <Link
            href="/"
            target="_blank"
            className="text-xs text-mute hover:text-gold transition-colors"
          >
            ← View live site
          </Link>
        </div>
      </aside>
      <main className="flex-1 p-6 lg:p-10">{children}</main>
    </div>
  );
}
