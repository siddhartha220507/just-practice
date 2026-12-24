import { useContext } from 'react';
import { postContext } from '../post.context.jsx';
import { getFeed } from '../services/post.api.js';

export const usePost = () => {
    const context = useContext(postContext);

    const {loading, setLoading, posts, setPosts, feed, setFeed} = context;

    const handleGetFeed = async () => {
        setLoading(true);
        const feed = await getFeed();
        setFeed(feed.posts);
        setLoading(false);
    }
    
    return {
        loading,
        posts,
        feed,
        handleGetFeed
    }
}