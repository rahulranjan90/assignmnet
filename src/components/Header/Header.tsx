import { useTheme } from "../../context/ThemeContext"
import styles from "./Style.module.css"
import { FaWifi, FaFire, FaBell,FaMoon, FaSun } from "react-icons/fa"

const Header = () => {
  const { dark, toggleTheme } = useTheme()

  return (
    <header className={styles.header}>

      <div className={styles.inner}>

        <div className={styles.logo}>
          <FaWifi style={{ color: 'red', fontSize: '18px' }} />
          <span>BackstagePass</span>
        </div>

        <div className={styles.actions}>
        <button
        className={styles.toggleTheme}
        onClick={toggleTheme}
      >
        {dark ? <FaSun /> : <FaMoon />}
      </button>
          <div className={styles.points}>
             <span className={styles.firespan}><FaFire className={styles.fireicon} /> 30</span>  <FaBell className={styles.bellicon}/>
          </div>

          <img
            src="https://i.pravatar.cc/40"
            alt="avatar"
            className={styles.avatar}
          />

        </div>

      </div>

    </header>
  )
}

export default Header