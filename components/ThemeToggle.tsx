'use client'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="w-8 h-8" /> // placeholder to prevent layout shift

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="p-2 border border-current rounded-sm hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors focus:outline-none"
      aria-label="Toggle Theme"
    >
      {theme === 'dark' ? (
        // Custom heavy geometric element for dark mode
        <div className="w-4 h-4 bg-current" />
      ) : (
        // Custom hollow geometric element for light mode
        <div className="w-4 h-4 border-2 border-current bg-transparent" />
      )}
    </button>
  )
}
