import React, { useState } from 'react';
import { useBlog } from './BlogContext';
import GlassCard from '../ui/GlassCard';

const BlogPostForm = ({ onPost, onPostSuccess }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) {
      setError('Title and content are required');
      return;
    }
    onPost({
      id: Date.now(),
      title,
      content,
      likes: 0,
      comments: [],
      createdAt: new Date().toISOString(),
    });
    setTitle('');
    setContent('');
    setError('');
    if (onPostSuccess) onPostSuccess();
  };

  return (
    <GlassCard className="w-full mx-auto mb-3">
      <h2 className="text-2xl font-bold mb-4">Post a New Blog</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full p-2 rounded border border-zinc-700 text-gray-900 dark:text-white bg-white dark:bg-black/20"
          required
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={e => setContent(e.target.value)}
          className="w-full p-2 rounded border border-zinc-800 min-h-[120px] text-gray-900 dark:text-white bg-white dark:bg-black/20"
          required
        />
        {error && <div className="text-red-500 text-sm">{error}</div>}
        <button
          type="submit"
          className="w-full p-3 rounded-xl bg-white/30 dark:bg-black/20 backdrop-blur-lg border border-gray-300 dark:border-white/10 shadow-lg hover:bg-white/50 dark:hover:bg-black/30 transition-all duration-300 focus:outline-none text-gray-900 dark:text-white font-light hover:scale-105"
          data-pointer
        >
          Post
        </button>
      </form>
    </GlassCard>
  );
};

export default BlogPostForm;
