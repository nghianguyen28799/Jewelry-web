import FloatingSocial from "@/components/FloatingSocial";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import type { ReactNode } from "react";

export default function MainLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      {/* Header */}
      <Header />

      {/* Page Content */}
      <main className="pt-24 min-h-screen">
        {children}
      </main>
      <Footer />
      <FloatingSocial />
    </>
  );
}