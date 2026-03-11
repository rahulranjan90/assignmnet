import type { Post, Day } from '../types/post.types';

export const days: Day[] = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  label: `Day - ${i + 1}`,
  isCompleted: i === 0,
  isLocked: i > 0,
}));

export const pinnedPost: Post = {
  id: 'pinned-1',
  author: {
    name: 'Russell Brunson',
    avatar: 'https://i.pravatar.cc/150?img=52',
  },
  timeAgo: '3 hrs ago',
  content: 'This 9-day fitness challenge is designed to help you build consistency, boost energy, and feel stronger - one day at a time. Each day comes with a simple, achievable fitness task that fits easily into your routine, no matter your current fitness level.',
  isPinned: true,
  tasks: [
    { id: 1, text: 'Minimum 20 minutes of sit-up' },
    { id: 2, text: 'Mention Intensity' },
    { id: 3, text: 'Upload Media (Optional)' },
  ],
  reactions: [
    { emoji: '🙏', count: 0 },
    { emoji: '😍', count: 18 },
  ],
  commentCount: 10,
  participantCount: 85,
  participantAvatars: [
    'https://i.pravatar.cc/150?img=1',
    'https://i.pravatar.cc/150?img=2',
    'https://i.pravatar.cc/150?img=3',
  ],
};

export const subscriberPost: Post = {
  id: 'sub-1',
  author: {
    name: 'Ashraf Idrishi',
    avatar: 'https://i.pravatar.cc/150?img=68',
  },
  timeAgo: '1s',
  content: 'Today challenge workout completed - feeling stronger already',
  isVideo: true,
  videoThumb: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
  reactions: [
    { emoji: '🙏', count: 0 },
    { emoji: '😍', count: 18 },
  ],
  commentCount: 10,
};

export const feedPosts: Post[] = [
  {
    id: 'feed-1',
    author: {
      name: 'Sayantan Chandra',
      initials: 'S',
      avatarColor: '#7B5CF5',
    },
    timeAgo: '1 hrs ago',
    content: 'Completed today challenge workout, one step closer to my goal.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    reactions: [
      { emoji: '🙏', count: 0 },
      { emoji: '😍', count: 18 },
    ],
    commentCount: 10,
  },
  {
    id: 'feed-2',
    author: {
      name: 'Maria Santos',
      initials: 'M',
      avatarColor: '#E85D75',
    },
    timeAgo: '2 hrs ago',
    content: 'Day 1 down! Crushed those sit-ups. My core is on fire 🔥',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80',
    reactions: [
      { emoji: '🙏', count: 5 },
      { emoji: '😍', count: 22 },
    ],
    commentCount: 7,
  },
  {
    id: 'feed-3',
    author: {
      name: 'James Okafor',
      avatar: 'https://i.pravatar.cc/150?img=12',
    },
    timeAgo: '3 hrs ago',
    content: 'Never skipping day 1. Intensity level: maximum. Let\'s go! 💪',
    reactions: [
      { emoji: '🙏', count: 2 },
      { emoji: '😍', count: 9 },
    ],
    commentCount: 3,
  },
];
