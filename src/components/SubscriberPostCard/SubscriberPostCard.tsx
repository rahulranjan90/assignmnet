import type { SubscriberPost } from "../../types/post.types"
import styles from "./Style.module.css"
import { BsThreeDots } from "react-icons/bs"
import { MdPushPin } from "react-icons/md"

interface Props {
  post: SubscriberPost
}

const SubscriberPostCard = ({ post }: Props) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>

        <div className={styles.header}>
          {post.participantAvatars && (
            <div className={styles.participantAvatars}>
              {post.participantAvatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  className={styles.participantAvatar}
                  style={{ zIndex: post.participantAvatars!.length - i }}
                />
              ))}
            </div>
          )}
          <p className={styles.headerText}>
            See what others <strong>{post.participantCount}+</strong> shared
          </p>
          <p className={styles.subText}>
            {post.participantCount}+ participants already completed
          </p>
        </div>

        <div className={styles.pinnedBar}>
          <MdPushPin size={13} />
          <span>This is a pinned post</span>
        </div>
        <div className={styles.divider} />
        <div className={styles.userRow}>
          <img src={post.avatar} className={styles.avatar} />
          <div className={styles.userInfo}>
            <span className={styles.authorName}>{post.author}</span>
            <span className={styles.time}>{post.time}</span>
          </div>
          <button className={styles.moreBtn}><BsThreeDots /></button>
        </div>
        <p className={styles.content}>{post.content}</p>

        {post.tasks && post.tasks.length > 0 && (
          <div className={styles.taskList}>
            {post.tasks.map((task, i) => (
              <div key={i} className={styles.taskItem}>
                <span className={styles.taskNumber}>{i + 1}</span>
                <span className={styles.taskText}>{task}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default SubscriberPostCard