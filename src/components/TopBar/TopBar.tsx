import styles from "./Style.module.css"
import { FaArrowLeft } from 'react-icons/fa';


interface Props {
  selectedDay: number
}


const TopBar = ({ selectedDay }: Props) => {
   
  return (
    <div className={styles.bar}>
        <div className={styles.inner}>

      <div className={styles.left}>
        <span className={styles.back}>
      <FaArrowLeft /> Back
        </span>
        <span className={styles.day}>Day {selectedDay} of 9</span>
      </div>

      <div className={styles.right}>
        <span>9-Day Fitness Challenge</span>
        <span className={styles.info}>ℹ</span>
      </div>
     
      </div>

    </div>
  )
}

export default TopBar