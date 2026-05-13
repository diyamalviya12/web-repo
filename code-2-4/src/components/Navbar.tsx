"use client"

import type React from "react"
import { Link } from "react-router-dom"

interface NavbarProps {
  theme: string
  setTheme: (theme: string) => void
}

const Navbar: React.FC<NavbarProps> = ({ theme, setTheme }) => (
  <nav className="sticky top-0 z-50 backdrop-blur-sm bg-white/95 dark:bg-slate-800/95 border-b border-[var(--color-border-light)] dark:border-[var(--color-dark-border)] shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-16">
        {/* Logo and Brand */}
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AT</span>
            </div>
            <span className="font-semibold text-slate-900 dark:text-white hidden sm:inline">Atria Navigation</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden sm:flex items-center gap-6">
            <Link
              to="/"
              className="text-sm font-medium text-text-muted dark:text-dark-text-muted hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              to="/navigation"
              className="text-sm font-medium text-text-muted dark:text-dark-text-muted hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              Navigation
            </Link>
          </div>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-2 rounded-lg bg-[var(--color-bg-light-secondary)] dark:bg-[var(--color-dark-bg-tertiary)] hover:bg-[var(--color-border-light)] dark:hover:bg-[var(--color-dark-border)] transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l-2.12-2.12a1 1 0 11 1.414-1.414l2.12 2.12a1 1 0 11-1.414 1.414zM2.05 6.464l2.12 2.12a1 1 0 11-1.414 1.414L.636 7.879a1 1 0 111.414-1.414zM17.95 13.536l-2.12-2.12a1 1 0 111.414-1.414l2.12 2.12a1 1 0 11-1.414 1.414z"
                clipRule="evenodd"
              />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-slate-700" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  </nav>
)

export default Navbar
