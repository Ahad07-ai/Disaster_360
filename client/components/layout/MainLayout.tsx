import { ReactNode } from "react";
import TopNav from "@/components/disaster360/TopNav";
import Footer from "@/components/disaster360/Footer";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <TopNav />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
