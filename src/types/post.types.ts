
export interface User {
  name: string
  avatar: string
  time: string
}
export interface FeedPost {
  id:number,
  author: string
  avatar: string
  content: string
  image?: string
  time?: string
  likes?: number
  comments?: number
  video?: string
  subscriberOnly?: boolean
  
}


export interface SubscriberPost {
  id: number
  author: string
  avatar: string
  content: string
  image?: string
  time?: string
  title?: string
  likes?: number
  comments?: number
  subscriberOnly?: boolean
  tasks?: string[]
  participantAvatars?: string[]
  participantCount?: number
}