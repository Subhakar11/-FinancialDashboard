'use client'
import React from 'react'

export default function Navbar({ dark, setDark }) {
  const items = [
    "CRM","Utilities","Insurance","Assets","Mutual","Research",
    "Transact Online","Goal GPS","Financial Planning","Wealth Report","Other"
  ]

  return (
    <header className="mb-6">
      <div className="flex items-center justify-between">
        {/* Logo + Menu */}
        <div className="flex items-center gap-4">
          <div className="bg-indigo-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold">
            FD
          </div>
          <nav className="hidden md:flex gap-3 text-sm">
            {items.map((i) => (
              <div
                key={i}
                className="px-3 py-1 rounded hover:bg-gray-100 dark:hover:bg-slate-700 cursor-pointer transition"
              >
                {i}
              </div>
            ))}
          </nav>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDark(prev => !prev)}
            className="px-3 py-1 rounded border flex items-center gap-1 transition"
          >
            {dark ? (
              <>
                🌙 <span className="hidden sm:inline">Dark</span>
              </>
            ) : (
              <>
                🌤️ <span className="hidden sm:inline">Light</span>
              </>
            )}
          </button>

          <div className="text-sm text-slate-500 dark:text-slate-300">
            Welcome
          </div>
        </div>
      </div>
    </header>
  )
}
