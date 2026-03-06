import { useState } from "react"
import type { FeedPost } from "../../types/post.types"
import styles from "./Style.module.css"

interface Props {
  post: FeedPost
}

const emojis = ["👍", "😍", "🔥", "😂", "👏"]

const FeedPostCard = ({ post }: Props) => {

  const [selectedEmoji, setSelectedEmoji] = useState<string | null>(null)
  const [showPicker, setShowPicker] = useState(false)

  return (
    <div className={styles.card}>

      <div className={styles.mainHeaderLine}>
        Your Submission
      </div>

      <div className={styles.header}>
        <img src={post.avatar} className={styles.avatar} />
        <div>
          <h4>{post.author}</h4>
          <span>{post.time}</span>
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.content}>{post.content}</p>

        {post.video ? (
          <video className={styles.video} controls>
            <source src={post.video} type="video/mp4" />
          </video>
        ) : (
          post.image && (
            <img src={post.image} className={styles.image} />
          )
        )}
      </div>
      <div className={styles.reactionRow}>
        <div className={styles.reactionBox} onClick={() => setShowPicker(!showPicker)}>
          {selectedEmoji ? selectedEmoji : "👍"} {post.likes}
        </div>
        {showPicker && (
          <div className={styles.emojiPicker}>
            {emojis.map((emoji) => (
              <span
                key={emoji}
                onClick={() => {
                  setSelectedEmoji(emoji)
                  setShowPicker(false)
                }}
              >
                {emoji}
              </span>
            ))}
          </div>
        )}

        <div className={styles.comments}>
         {post.comments} Comments
        </div>

      </div>

    </div>
  )
}

export default FeedPostCard


