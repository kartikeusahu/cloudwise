"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Cloud, GitCompare, LayoutDashboard, Save, Settings2 } from "lucide-react";
const links = [
  ["/", "Dashboard", LayoutDashboard], ["/workload", "Workload input", Settings2],
  ["/how-we-decide", "How we decide", BookOpen], ["/scenarios", "Saved scenarios", Save], ["/compare", "Compare scenarios", GitCompare]
] as const;
export function Sidebar() {
  const path = usePathname();
  return <aside className="w-full shrink-0 bg-[#102b4e] p-5 text-white md:min-h-screen md:w-64">
    <Link href="/" className="mb-7 flex items-center gap-3"><span className="rounded-xl bg-white/10 p-2"><Cloud/></span><span><b className="text-xl">CloudWise</b><small className="block text-blue-200">Cloud cost advisor</small></span></Link>
    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-200">Workspace</p>
    <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">{links.map(([href,label,Icon]) => <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${path === href ? "bg-white text-[#102b4e]" : "text-blue-100 hover:bg-white/10"}`}><Icon size={18}/>{label}</Link>)}</nav>
    <div className="mt-8 hidden rounded-xl border border-white/15 bg-white/5 p-4 text-sm md:block"><p className="font-semibold">ABES Cloud Hackathon 2026</p><p className="mt-1 text-xs leading-5 text-blue-200">Problem 2 · CloudWise<br/>All costs are simulated.</p></div>
  </aside>;
}
