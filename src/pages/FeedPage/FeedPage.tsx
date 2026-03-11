import React, { useState } from 'react'
import MainLayout from '../../layout/MainLayout'
import TopBar from '../../components/TopBar/TopBar'
import Header from '../../components/Header/Header'
import Sidebar from '../../components/Sidebar/Sidebar'
import SubscriberPostCard from '../../components/SubscriberPostCard/SubscriberPostCard'
import FeedPostCard from '../../components/FeedPostCard/FeedPostCard'
import { subscriberPost, pinnedPost, feedPosts } from '../../data/mockData'
import type { Day } from '../../types/post.types'
import styles from './FeedPage.module.css'

const TOTAL_DAYS = 9

const initialDays: Day[] = Array.from({ length: TOTAL_DAYS }, (_, i) => ({
  id: i + 1,
  label: `Day - ${i + 1}`,
  isCompleted: i === 0,
  isLocked: false, 
}))

const FeedPage: React.FC = () => {
  const [activeDay, setActiveDay] = useState(1)
  const [days, setDays] = useState<Day[]>(initialDays)

  const handleSelectDay = (id: number) => {
    setActiveDay(id)
    setDays(prev =>
      prev.map(d => (d.id === id ? { ...d, isCompleted: true } : d))
    )
  }

  return (
    <MainLayout
      topbar={<TopBar />}
      header={
        <Header
          dayLabel={String(activeDay)}
          totalDays={TOTAL_DAYS}
          challengeTitle="9-Day Fitness Challenge"
        />
      }
      sidebar={
        <Sidebar
          days={days}
          activeDay={activeDay}
          onSelectDay={handleSelectDay}
        />
      }
    >
      <div className={styles.feed}>
        <SubscriberPostCard post={subscriberPost} />
        <FeedPostCard post={pinnedPost} />
        {feedPosts.map(post => (
          <FeedPostCard key={post.id} post={post} />
        ))}
      </div>
    </MainLayout>
  )
}

export default FeedPage
