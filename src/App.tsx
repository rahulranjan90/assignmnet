import React from 'react'
import { ThemeProvider } from './context/ThemeContext'
import FeedPage from './pages/FeedPage/FeedPage'
import './index.css'

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <FeedPage />
    </ThemeProvider>
  )
}

export default App
