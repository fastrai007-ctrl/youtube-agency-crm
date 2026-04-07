"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Users, UserPlus, Youtube, FileText, DollarSign, Calendar, Bot, Tv2, Settings, X
} from "lucide-react";

const NAV_LINKS = [
  { href: "/clients",              label: "Clients",    icon: Users },
  { href: "/leads",                label: "Leads",      icon: UserPlus },
  { href: "/youtube-intelligence", label: "YT Intel",   icon: Tv2 },
  { href: "/scripts",              label: "Scripts",    icon: FileText },
  { href: "/financials",           label: "Financials", icon: DollarSign },
  { href: "/calendar",             label: "Calendar",   icon: Calendar },
  { href: "/agent",                label: "Agent",      icon: Bot },
  { href: "/settings",             label: "Settings",   icon: Settings },
];

interface SidebarProps {
  isMobile?: boolean;
  mobileOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ isMobile = false, mobileOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();

  const transform = isMobile ? (mobileOpen ? "translateX(0)" : "translateX(-100%)") : "translateX(0)";

  return (
    <aside
      className="glass-sidebar"
      style={{
        position: "fixed",
        top: 0, left: 0, bottom: 0,
        width: "var(--sidebar-width)",
        zIndex: 40,
        display: "flex",
        flexDirection: "column",
        transform,
        transition: "transform 300ms cubic-bezier(.16,1,.3,1)",
      }}
    >
      {/* Brand */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "20px 16px", borderBottom: "1px solid rgba(37,99,235,0.08)", position: "relative" }}>
        {/* Mobile close button */}
        {isMobile && (
          <button
            onClick={onClose}
            style={{ position: "absolute", top: 10, right: 10, padding: 6, color: "#94a3b8", background: "none", border: "none", cursor: "pointer" }}
          >
            <X size={16} />
          </button>
        )}
        <div style={{
          width: 32, height: 32, borderRadius: 12, flexShrink: 0,
          background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
          boxShadow: "0 2px 10px rgba(37,99,235,0.35)",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Youtube size={14} color="white" />
        </div>
        <div style={{ minWidth: 0 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: "#0f172a", lineHeight: 1, margin: 0 }}>YouTube Agency OS</p>
          <p style={{ fontSize: 10, color: "#94a3b8", lineHeight: 1, marginTop: 3, marginBottom: 0 }}>by FASTR AI</p>
        </div>
        <span style={{
          marginLeft: "auto", borderRadius: 100, fontSize: 9, fontWeight: 700,
          padding: "2px 6px", letterSpacing: "0.05em", flexShrink: 0,
          background: "rgba(37,99,235,0.1)", color: "#2563eb",
        }}>DEMO</span>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, overflowY: "auto", padding: "16px 12px" }}>
        <p style={{ fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", color: "#94a3b8", padding: "0 8px", marginBottom: 12, marginTop: 0 }}>
          Navigation
        </p>
        {NAV_LINKS.map(({ href, label, icon: Icon }) => {
          const isActive = href === "/clients"
            ? pathname === "/clients" || pathname.startsWith("/clients/")
            : pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "8px 12px", borderRadius: 12, marginBottom: 2,
                fontSize: 14, fontWeight: 500, textDecoration: "none",
                transition: "all 150ms ease",
                color: isActive ? "#1d4ed8" : "#64748b",
                background: isActive ? "rgba(37,99,235,0.08)" : "transparent",
                border: isActive ? "1px solid rgba(37,99,235,0.15)" : "1px solid transparent",
              }}
            >
              <Icon size={15} color={isActive ? "#2563eb" : "#94a3b8"} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{ padding: "14px 20px", borderTop: "1px solid rgba(37,99,235,0.08)" }}>
        <p style={{ fontSize: 10, color: "#94a3b8", margin: 0 }}>FASTR AI © 2026</p>
      </div>
    </aside>
  );
}
