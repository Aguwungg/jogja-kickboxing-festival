import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EventQuickAccessBar from "@/components/layout/EventQuickAccessBar";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <div id="main-content" className="pb-16 lg:pb-0">
        {children}
      </div>
      <Footer />
      <EventQuickAccessBar />
    </>
  );
}
