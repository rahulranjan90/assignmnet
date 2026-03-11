export type Post = {
  id: string
  author: {
    name: string
    avatar?: string
    initials?: string
    avatarColor?: string
  }
  timeAgo: string
  content: string
  image?: string
  videoThumb?: string
  isVideo?: boolean
  reactions: {
    emoji: string
    count: number
  }[]
  commentCount: number
  isPinned?: boolean
  tasks?: Task[]
  participantCount?: number
  participantAvatars?: string[]
}

export type Task = {
  id: number
  text: string
}

export type Day = {
  id: number
  label: string
  isCompleted: boolean
  isLocked: boolean
}
