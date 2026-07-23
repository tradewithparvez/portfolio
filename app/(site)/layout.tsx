import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

/** Shared chrome for every public page. Admin has its own layout. */
export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <main id="main" className="flex-1 pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}
