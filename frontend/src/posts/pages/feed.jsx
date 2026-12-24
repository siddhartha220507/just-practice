import { useEffect } from 'react';
import "../styles/feed.scss"
import Post from '../components/post'
import { usePost } from '../hooks/usePost'



const feed = () => {
  const {feed, handleGetFeed, loading} = usePost()

  useEffect(() => {
    handleGetFeed()
  }, [])

  if(loading || !feed) return <main><h1>feed is Loading...</h1></main>

  
  

  return (
    <main className="feed-page">
      <div className="feed">
       <div className="posts">
        {feed.map(post=>{
          return <Post key={post._id} user={post.user} post={post} likes={post.likes} /> 
        })}
       </div>
      </div>
    </main>

  )
}

export default feed
