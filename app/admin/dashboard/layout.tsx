import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return <>
    <div className="wrap counsel-admin-nav">
      <Link className="text-link" href="/admin/dashboard">Dashboard</Link>
      <Link className="button button-dark" href="/admin/dashboard/counsel">Manage counsel</Link>
    </div>
    {children}
  </>;
}
