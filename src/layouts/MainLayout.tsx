import { useState } from "react"
import type { PropsWithChildren } from "react"
import Header from "../components/Header/Header"
import Sidebar from "../components/Sidebar/Sidebar"
import TopBar from "../components/TopBar/TopBar"
import styles from "./Style.module.css"

type LayoutProps = PropsWithChildren

const MainLayout = ({ children }: LayoutProps) => {

  const [selectedDay, setSelectedDay] = useState<number>(1)

  return (
    <div className={styles.container}>

      <Header />

      <TopBar selectedDay={selectedDay}  />

      <div className={styles.wrapper}>

        <Sidebar 
          activeDay={selectedDay} 
          setActiveDay={setSelectedDay}
        />

        <main className={styles.content}>
          {children}
        </main>

      </div>

    </div>
  )
}

export default MainLayout