import React from 'react';
import { Post } from '../types';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-lg text-gray-900 mb-3 capitalize">
        {post.title}
      </h3>
      <p className="text-gray-600 leading-relaxed">{post.body}</p>
    </div>
  );
};

export default PostCard;