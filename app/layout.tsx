import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
export const metadata: Metadata = { title: "CloudWise | Cloud Cost Advisor", description: "Cloud service model and cost advisor for the ABES Cloud Hackathon." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><div className="min-h-screen md:flex"><Sidebar/><main className="min-w-0 flex-1 p-4 md:p-8">{children}</main></div></body></html>;
}
