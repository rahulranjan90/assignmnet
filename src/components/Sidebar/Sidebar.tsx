import styles from "./Style.module.css"
import { FaLock, FaCheck } from "react-icons/fa"

const days = [1,2,3,4,5,6,7,8,9]

interface Props {
  activeDay: number
  setActiveDay: (day: number) => void
}

const Sidebar = ({ activeDay, setActiveDay }: Props) => {

  return (
    <div className={styles.sidebar}>

      {days.map((day) => {

        const locked = day > activeDay
        const completed = day < activeDay

        return (

          <div
            key={day}
            className={`${styles.day} 
            ${activeDay === day ? styles.active : ""}
            ${locked ? styles.locked : ""}`}

            // onClick={() => {
            //   if (!locked) setActiveDay(day)
            // }}
         onClick={() => setActiveDay(day)}
          >

            Day - {day}

            {(completed || activeDay === day) && (
              <FaCheck style={{ color: "green" }} />
            )}

            {locked && (
              <FaLock style={{ color: "black" }} />
            )}

          </div>

        )

      })}

    </div>
  )
}

export default Sidebar