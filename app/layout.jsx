"use client";   // ✅ Required for hooks in App Router

import "./globals.css";
import { useState, useLayoutEffect } from "react";
import Navbar from "../components/Navbar";

// ❌ metadata ko hata diya, kyunki "use client" file me export allowed nahi hai
// Agar metadata chahiye to ek alag server component bana ke usme add karo.

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}

function ClientWrapper({ children }) {
  const [dark, setDark] = useState(false);

  // Load saved theme before first paint (no flicker)
  useLayoutEffect(() => {
    const stored = localStorage.getItem("dark");
    const initialDark = stored === "1";
    setDark(initialDark);
    document.documentElement.classList.toggle("dark", initialDark);
  }, []);

  // Update theme on toggle
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("dark", dark ? "1" : "0");
  }, [dark]);

  return (
    <div className="page-root min-h-screen px-4 py-6 text-[--text] transition">
      <Navbar dark={dark} setDark={setDark} />
      <main className="max-w-7xl mx-auto">{children}</main>
    </div>
  );
}
