"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Sidebar } from "./Sidebar";
import { Menu, Youtube } from "lucide-react";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Close sidebar when navigating
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  if (pathname === "/login") return <>{children}</>;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Mobile overlay */}
      {isMobile && mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed", inset: 0, zIndex: 30,
            background: "rgba(0,0,0,0.4)",
          }}
        />
      )}

      <Sidebar isMobile={isMobile} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <main style={{ flex: 1, overflowY: "auto", minWidth: 0, marginLeft: isMobile ? 0 : "var(--sidebar-width)" }}>
        {/* Mobile top bar */}
        {isMobile && (
          <div
            style={{
              position: "sticky", top: 0, zIndex: 20,
              display: "flex", alignItems: "center", gap: 12, padding: "0 16px",
              height: 56,
              background: "rgba(255,255,255,0.95)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderBottom: "1px solid rgba(37,99,235,0.09)",
              boxShadow: "0 1px 12px rgba(37,99,235,0.07)",
            }}
          >
            <button
              onClick={() => setMobileOpen(true)}
              style={{ color: "#475569", padding: 6, marginLeft: -6, background: "none", border: "none", cursor: "pointer" }}
            >
              <Menu size={20} />
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 26, height: 26, borderRadius: 8,
                background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
              }}>
                <Youtube size={12} color="white" />
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>YouTube Agency OS</span>
            </div>
          </div>
        )}

        <div style={{ maxWidth: 1024, margin: "0 auto", padding: isMobile ? "20px 16px" : "32px 24px" }}>
          {children}
        </div>
      </main>
    </div>
  );
}
