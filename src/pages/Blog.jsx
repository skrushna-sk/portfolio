import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import GlassCard from '../ui/GlassCard';
import { useBlog } from './BlogContext';
import BlogPostForm from './BlogPostForm';

const AUTHOR_EMAIL = 'skrushna.sk@gmail.com';

import { useNavigate } from 'react-router-dom';

const Blog = ({ isAuthor, setIsAuthor }) => {
  const { blogs, addBlog, likeBlog, addComment } = useBlog();
  const [commentText, setCommentText] = useState({});
  const [floatingThumbs, setFloatingThumbs] = useState([]);
  // Try to get device owner name (best effort, fallback to 'User')
  let deviceOwner = 'User';
  try {
    if (window.navigator.userAgent) {
      // Use a substring of userAgent as a pseudo-username (not private, just for demo)
      deviceOwner = window.navigator.userAgent.split(' ')[0] || 'User';
    }
  } catch {}
  const [openCommentId, setOpenCommentId] = useState(null);
  const commentBoxRef = useRef(null);
  const [shareMsg, setShareMsg] = useState('');
  const [sharedBlogId, setSharedBlogId] = useState(null);
  const navigate = useNavigate();

  const handleLike = (id) => {
    likeBlog(id);
  };

  const handleComment = (id) => {
    if (!commentText[id]) return;
    // Store as "username: comment"
    addComment(id, `${deviceOwner}: ${commentText[id]}`);
    setCommentText((prev) => ({ ...prev, [id]: '' }));
  };

  const handleShare = (blog) => {
    const url = window.location.href;
    navigator.clipboard.writeText(`${blog.title} - ${url}`);
    setSharedBlogId(blog.id);
    setShareMsg('Blog link copied!');
    setTimeout(() => {
      setShareMsg('');
      setSharedBlogId(null);
    }, 2000);
  };

  // Close comment box on outside click
  useEffect(() => {
    if (openCommentId === null) return;
    function handleClick(e) {
      if (commentBoxRef.current && !commentBoxRef.current.contains(e.target)) {
        setOpenCommentId(null);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [openCommentId]);

  // Remove floating thumbs after animation
  useEffect(() => {
    if (!floatingThumbs.length) return;
    const timeout = setTimeout(() => {
      setFloatingThumbs((prev) => prev.slice(1));
    }, 1000);
    return () => clearTimeout(timeout);
  }, [floatingThumbs]);

  // Add animation for floating thumb (only once)
  useEffect(() => {
    if (document.getElementById('floatThumbKeyframes')) return;
    const style = document.createElement('style');
    style.id = 'floatThumbKeyframes';
    style.innerHTML = `@keyframes floatThumb {
      0% { opacity: 1; transform: translate(-50%, 0) scale(1); }
      70% { opacity: 0.8; transform: translate(-50%, -40px) scale(1.2); }
      100% { opacity: 0; transform: translate(-50%, -80px) scale(0.8); }
    }`;
    document.head.appendChild(style);
  }, []);

  return (
    <div className="pt-24 max-w-3xl mx-auto">
      {!isAuthor ? (
        <div className="flex justify-center">
          <Link
            to="/author-signin"
            className="text-xl md:text-xl mb-3 text-center px-3 rounded-full bg-white/30 dark:bg-black/20 backdrop-blur-lg border border-gray-300 dark:border-white/10 shadow-lg hover:bg-white/50 dark:hover:bg-black/30 transition-all duration-300 focus:outline-none active:bg-emerald-800 text-gray-900 dark:text-white"
            data-pointer
          >
            Blogs
          </Link>
        </div>
      ) : (
        <h2 className="text-3xl md:text-4xl font-bold mb-3 text-center">Blog</h2>
      )}
      {isAuthor && <BlogPostForm onPost={addBlog} onPostSuccess={() => { setIsAuthor(false); navigate('/blog'); }} />}
      {blogs.length === 0 && (
        <GlassCard className="text-center p-8 mb-3">No blog posts yet.</GlassCard>
      )}
      {blogs.map((blog) => (
        <GlassCard key={blog.id} className="mb-8 relative">
          {/* Show share message only over the card that was shared */}
          {shareMsg && sharedBlogId === blog.id && (
            <div className="absolute left-1/2 -top-6 -translate-x-1/2 z-10 px-3 py-1 rounded-xl bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 shadow-lg border border-green-300 dark:border-green-700 animate-fade-in text-xs font-medium">
              {shareMsg}
            </div>
          )}
          <div className="mb-2 flex justify-between items-center">
            <h3 className="text-xl font-semibold">{blog.title}</h3>
            <span className="text-xs text-gray-500">{new Date(blog.createdAt).toLocaleString()}</span>
          </div>
          <div className="mb-4 whitespace-pre-line">{blog.content}</div>
          <div className="flex items-center space-x-4 mb-2">
            <button onClick={() => handleLike(blog.id)} className="text-emerald-600 hover:underline focus:outline-none active:text-emerald-800">Like({blog.likes || 0})</button>
            <button onClick={() => handleShare(blog)} className="text-yellow-800 hover:underline">Share</button>
            <button onClick={() => setOpenCommentId(openCommentId === blog.id ? null : blog.id)} className="text-yellow-600 hover:underline focus:outline-none active:text-yellow-800">Comment</button>
          </div>
          {openCommentId === blog.id && (
            <div ref={commentBoxRef} className="mt-2">
              <div className="rounded-2xl p-4 bg-yellow-100/10 dark:bg-black/10 border border-yellow-300/40 dark:border-white/10 transition-all duration-300">
                <div className="mb-2">
                  <strong>Comments:</strong>
                  <ul className="ml-4 mt-1 space-y-1">
                    {(blog.comments || []).map((c, i) => (
                      <li key={i} className="text-sm text-gray-700 dark:text-gray-200">&#9679; {c}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex space-x-2 mt-2">
                  <input
                    type="text"
                    placeholder="Add a comment..."
                    value={commentText[blog.id] || ''}
                    onChange={e => setCommentText(prev => ({ ...prev, [blog.id]: e.target.value }))}
                    className="flex-1 p-2 rounded border border-gray-300 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white"
                    autoFocus
                  />
                  <button
                    onClick={() => handleComment(blog.id)}
                    className="px-4 py-2 rounded-xl bg-white/10 dark:bg-black/10 text-white font-bold bg-emerald-400 hover:bg-emerald-500 transition-all duration-300 shadow hover:scale-105 focus:outline-none active:bg-emerald-800 dark:bg-emerald-500 dark:hover:bg-emerald-600 dark:active:bg-emerald-800"
                    data-pointer
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          )}
        </GlassCard>
      ))}
    </div>
  );
};

export default Blog;
