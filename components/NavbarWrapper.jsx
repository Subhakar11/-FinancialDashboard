"use client";
import { useState, useLayoutEffect } from "react";
import Navbar from "./Navbar";

export default function NavbarWrapper({ children }) {
  const [dark, setDark] = useState(false);

  // Load theme from localStorage before first paint (useLayoutEffect = no blink)
  useLayoutEffect(() => {
    const stored = localStorage.getItem("dark");
    if (stored === "1") {
      setDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // Whenever "dark" changes, update DOM + save preference
  useLayoutEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("dark", "1");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("dark", "0");
    }
  }, [dark]);

  return (
    <div className="page-root min-h-screen px-4 py-6 text-[--text] transition">
      <Navbar dark={dark} setDark={setDark} />
      <main className="max-w-7xl mx-auto">{children}</main>
    </div>
  );
}
