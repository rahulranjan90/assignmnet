import React from 'react'
import type { Day } from '../../types/post.types'
import styles from './Sidebar.module.css'

interface SidebarProps {
  days: Day[]
  activeDay: number
  onSelectDay: (id: number) => void
}

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill="#22c55e"/>
    <polyline points="9 12 11 14 15 10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const LockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
)

interface DayItemProps {
  day: Day
  isActive: boolean
  onSelectDay: (id: number) => void
}

const DayItem: React.FC<DayItemProps> = ({ day, isActive, onSelectDay }) => {
  const visuallyLocked = !day.isCompleted && !isActive

  const classes = [
    styles.dayItem,
    isActive ? styles.active : '',
    visuallyLocked ? styles.locked : '',
  ].filter(Boolean).join(' ')

  return (
    <button
      key={day.id}
      className={classes}
      onClick={() => onSelectDay(day.id)}
    >
      <span className={styles.dayLabel}>{day.label}</span>
      <span className={styles.dayStatus}>
        {day.isCompleted
          ? <CheckIcon />
          : <span className={styles.lockIcon}><LockIcon /></span>}
      </span>
    </button>
  )
}

const Sidebar: React.FC<SidebarProps> = ({ days, activeDay, onSelectDay }) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.list}>
        {days.map((day) => {
          const isActive = day.id === activeDay
          return (
            <DayItem
              key={day.id}
              day={day}
              isActive={isActive}
              onSelectDay={onSelectDay}
            />
          )
        })}
      </div>
    </aside>
  )
}

export default Sidebar
