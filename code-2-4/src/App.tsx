"use client"

import type React from "react"
import { useState, useEffect, useMemo } from "react"
import { Outlet } from "react-router-dom"
import Navbar from "./components/Navbar"

const App: React.FC = () => {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light")

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    localStorage.setItem("theme", theme)
  }, [theme])

  const themeContextValue = useMemo(() => ({ theme, setTheme }), [theme])

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-light)] dark:bg-[var(--color-dark-bg)]">
      <Navbar theme={themeContextValue.theme} setTheme={themeContextValue.setTheme} />
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  )
}

export default App
