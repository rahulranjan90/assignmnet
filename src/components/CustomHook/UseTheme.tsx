import { createContext, useContext, useState, useEffect } from "react"
import type { ReactNode } from "react"

type Theme = "light" | "dark"

interface ThemeContextType {
  theme: Theme
  dark: boolean
  toggleTheme: () => void
  setTheme: (theme: Theme) => void
}

interface ThemeProviderProps {
  children: ReactNode
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const ThemeProvider = ({ children }: ThemeProviderProps) => {

  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme") as Theme | null
    return savedTheme || "light"
  })

  const dark = theme === "dark"

  const toggleTheme = () => {
    setTheme(dark ? "light" : "dark")
  }

  useEffect(() => {
    document.body.classList.toggle("dark", dark)
    localStorage.setItem("theme", theme)
  }, [theme, dark])

  return (
    <ThemeContext.Provider value={{ theme, dark, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useThemeContext = () => {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider")
  }

  return context
}