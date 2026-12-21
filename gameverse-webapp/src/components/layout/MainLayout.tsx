import { useState } from "react";
import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function MainLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <div className="relative z-30 hidden h-screen w-62.5 shrink-0 lg:sticky lg:top-0 lg:block">
          <Sidebar />
        </div>

        {/* Mobile Overlay */}
        {isMobileMenuOpen && (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={closeMobileMenu}
            className="fixed inset-0 z-40 cursor-pointer bg-black/70 backdrop-blur-[2px] lg:hidden"
          />
        )}

        {/* Mobile Drawer */}
        <div
          className={`fixed inset-y-0 left-0 z-50 transition-transform duration-200 ease-out lg:hidden ${
            isMobileMenuOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }`}
          aria-hidden={!isMobileMenuOpen}
        >
          <Sidebar
            isMobile
            onClose={closeMobileMenu}
          />
        </div>

        {/* Main Content */}
        <div className="relative z-10 flex min-w-0 flex-1 flex-col">
          <Header
            onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          />
          <main className="min-w-0 flex-1 px-4 py-7 sm:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-[1600px]">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
