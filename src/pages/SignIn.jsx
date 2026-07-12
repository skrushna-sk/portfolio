import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlog } from './BlogContext';
import GlassCard from '../ui/GlassCard';

const AUTHOR_EMAIL = 'skrushna.sk@gmail.com';
const AUTHOR_PASSWORD = '123';

const SignIn = ({ onSignIn }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === AUTHOR_EMAIL && password === AUTHOR_PASSWORD) {
      onSignIn();
      navigate('/blog');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[60vh] pt-24">
      <GlassCard className="w-full max-w-md p-8 flex flex-col items-center">
        <h2 className="text-3xl font-bold mb-6 text-center">Author Sign In</h2>
        <form onSubmit={handleSubmit} className="w-full space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl border border-white/20 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 transition"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl border border-white/20 dark:border-white/10 bg-white/20 dark:bg-black/20 focus:outline-none text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 transition"
            required
          />
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <button
            type="submit"
            className="w-full p-3 rounded-xl bg-emerald-400 text-white font-bold hover:bg-emerald-500 transition-all duration-300 shadow hover:scale-105 focus:outline-none active:bg-emerald-800"
            data-pointer
          >
            Sign In
          </button>
        </form>
      </GlassCard>
    </div>
  );
};

export default SignIn;
