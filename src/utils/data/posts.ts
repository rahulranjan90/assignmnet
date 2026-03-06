import type { FeedPost, SubscriberPost } from "../../types/post.types"

export const feedPosts: FeedPost[] = [
  {
    id: 1,
    author: "Amit Gupta",
    avatar: "https://i.pravatar.cc/60",
    content: "Exclusive backstage content for subscribers!",
     video: "https://www.w3schools.com/html/mov_bbb.mp4",
    subscriberOnly: true,
    likes: 18,
    comments: 10,
    time: "2s",
    
  }
]

export const subscriberPosts: SubscriberPost[] = [
  {
    id: 1,
    author: "Avinash Singh",
    avatar: "https://i.pravatar.cc/60",
    content: "This 9-day fitness challenge is designed to help you build consistency, boost energy, and feel stronger – one day at a time. Each day comes with a simple, achievable fitness task that fits easily into your routine, no matter your current fitness level.",
    image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e",
    subscriberOnly: true,
    likes: 230,
    comments: 45,
    time: "2h ago",
    participantCount: 85,
    participantAvatars: [
      "https://i.pravatar.cc/60?img=1",
      "https://i.pravatar.cc/60?img=2",
      "https://i.pravatar.cc/60?img=3",
    ],
    tasks: [
      "Minimum 20 minutes of sit-up",
      "Mention Intensity",
      "Upload Media (Optional)",
    ]
  }
]