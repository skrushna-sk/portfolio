import React, { useState, useEffect, useCallback } from 'react';
import GlassCard from '../ui/GlassCard';

const BlogContext = React.createContext();
export const useBlog = () => React.useContext(BlogContext);

const API_URL = 'http://localhost:4000/blogs';

const BlogProvider = ({ children }) => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all blogs from backend
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const res = await fetch(API_URL);
        console.log(res)
        if (!res.ok) throw new Error('Failed to fetch blogs');
        const data = await res.json();
        setBlogs(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  console.log("blocg conent page")
  // Add a new blog
  const addBlog = async (blog) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: blog.title, content: blog.content })
      });
      console.log(res);
      if (!res.ok) throw new Error('Failed to add blog');
      const newBlog = await res.json();
      setBlogs((prev) => [newBlog, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  // Like a blog (persist to backend)
  const likeBlog = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}/like`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to like blog');
      const updatedBlog = await res.json();
      setBlogs((prev) => prev.map(b => b.id === id ? updatedBlog : b));
    } catch (err) {
      setError(err.message);
    }
  };

  // Add a comment (persist to backend)
  const addComment = async (id, comment) => {
    try {
      const res = await fetch(`${API_URL}/${id}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment })
      });
      if (!res.ok) throw new Error('Failed to add comment');
      const updatedBlog = await res.json();
      setBlogs((prev) => prev.map(b => b.id === id ? updatedBlog : b));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <BlogContext.Provider value={{ blogs, addBlog, likeBlog, addComment, loading, error }}>
      {children}
    </BlogContext.Provider>
  );
};

export default BlogProvider;
