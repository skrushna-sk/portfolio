import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Layout from './pages/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Utilities from './pages/Utilities';
import Blog from './pages/Blog';
import BlogProvider from './pages/BlogContext';
import SignIn from './pages/SignIn';

const AUTHOR_EMAIL = 'skrushna.sk@gmail.com';

const App = () => {
  const [isAuthor, setIsAuthor] = useState(false);
  return (
    <BlogProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="utilities" element={<Utilities />} />
          <Route path="blog" element={<Blog isAuthor={isAuthor} setIsAuthor={setIsAuthor} />} />
          <Route path="author-signin" element={<SignIn onSignIn={() => setIsAuthor(true)} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BlogProvider>
  );
};

export default App;
