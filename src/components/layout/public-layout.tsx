import { FloatingNav } from "@/components/layout/floating-nav";
import { SiteFooter } from "@/components/layout/site-footer";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <FloatingNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}
