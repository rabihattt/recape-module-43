import React from 'react';
import { useLoaderData } from 'react-router';
import Post from './Post';

const Posts = () => {
    const posts = useLoaderData()
    console.log(posts)
    return (
        <div>
            <h3>posts part</h3>
            {
                posts.map(post=> <Post post = {post} ></Post>  )
            }
            
        </div>
    );
};

export default Posts;