
import FeedPostCard from "../components/FeedPostCard/FeedPostCard"
import SubscriberPostCard from "../components/SubscriberPostCard/SubscriberPostCard"
import { feedPosts, subscriberPosts } from "../utils/data/posts" 
import styles from "./Style.module.css"

const Home = () => {
  return (
    <div className={styles.mainContentBody}>
      {feedPosts.map((post) => (
        <FeedPostCard key={post.id} post={post} />
      ))}

     <section className={styles.section}>
        {subscriberPosts.map((post) => (
          <SubscriberPostCard key={post.id} post={post} />
        ))}
      </section>
    </div>
  )
}

export default Home
