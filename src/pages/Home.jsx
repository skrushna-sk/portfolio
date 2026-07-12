import React from 'react';
import GlassCard from '../ui/GlassCard';

const Home = () => {
  // ...existing code for HomePage from your previous code...
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-24">
      {/* ...profile, skills, and currently working cards... */}
        <GlassCard className="lg:col-span-2 flex flex-col items-center text-center p-12 cursor-text border border-gray-300 dark:border-transparent hover:cursor-pointer">
            <img
              src="/src/media/IMG_20230126_084825.png"
              alt="Profile"
              className="w-32 h-32 rounded-full mb-4 border border-gray-300 dark:border-gray-600
                        shadow-xl dark:shadow-gray-800 transform scale-105 
                        hover:scale-110 hover:shadow-xl hover:shadow-gray-700 dark:hover:shadow-gray-950
                        transition-all duration-300 ease-out"
            />
            <h1 className="text-4xl md:text-5xl font-bold mb-2">SHRIKRUSHNA KARALE</h1>
            <p className="text-lg text-gray-900/70 dark:text-white/70">
            A passionate software developer creating elegant and simple user experiences.
            </p>
        </GlassCard>
        <GlassCard className="flex flex-col cursor-text border border-gray-300 dark:border-transparent">
            <h2 className="text-2xl font-bold mb-4">Currently Working</h2>
            <p className="text-gray-900/70 dark:text-white/70 mb-4">
            Building the future of interactive web applications with modern technologies.
            </p>
            <span className="inline-flex items-center space-x-2 text-gray-900/90 dark:text-white/90">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span>Online</span>
            </span>
        </GlassCard>
        <GlassCard className="lg:col-span-3 border border-gray-300 dark:border-transparent">
            <h2 className="text-2xl font-bold mb-4 cursor-text">Technology Proficiency</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 transition-all duration-300 rounded-2xl p-3">
            {[
                { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg', url: 'https://react.dev/' },
                { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original-wordmark.svg', url: 'https://nodejs.org/' },
                { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', url: 'https://www.python.org/' },
                { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', url: 'https://developer.mozilla.org/docs/Web/JavaScript' },
                { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg', url: 'https://expressjs.com/' },
                { name: 'SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original-wordmark.svg', url: 'https://www.w3schools.com/sql/default.asp' },
                { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg', url: 'https://www.mongodb.com/' },
                { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg', url: 'https://developer.mozilla.org/docs/Web/HTML' },
                { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg', url: 'https://developer.mozilla.org/docs/Web/CSS' },
                { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg', url: 'https://tailwindcss.com/' },
                { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg', url: 'https://figma.com/' },
                { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg', url: 'https://git-scm.com/' },
                { name: 'Flask', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg', url: 'https://flask.palletsprojects.com/' },
                { name: 'APIs', icon: 'https://cdn-icons-png.flaticon.com/512/718/718064.png', url: 'https://aws.amazon.com/what-is/api' },
                { name: 'Software Development', icon: 'https://cdn-icons-png.flaticon.com/512/7991/7991055.png', url: 'https://en.wikipedia.org/wiki/Software_development' },
                { name: 'Web Development', icon: 'https://cdn-icons-png.flaticon.com/512/1055/1055687.png', url: 'https://developer.mozilla.org/docs/Learn' },
                { name: 'Full Stack Development', icon: 'https://cdn-icons-png.flaticon.com/512/5432/5432506.png', url: 'https://roadmap.sh/full-stack' },
                { name: 'Databases', icon: 'https://cdn-icons-png.flaticon.com/512/6174/6174618.png', url: 'https://www.oracle.com/in/database/what-is-database' },
                { name: 'Data Structures', icon: 'https://cdn-icons-png.flaticon.com/512/12056/12056683.png', url: 'https://en.wikipedia.org/wiki/Data_structure' },
                { name: 'Algorithms', icon: 'https://cdn-icons-png.flaticon.com/512/9422/9422872.png', url: 'https://en.wikipedia.org/wiki/Algorithm' },

            ].map((skill, index) => (
                <a
                key={index}
                href={skill.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 p-3 rounded-lg bg-white-100/10 dark:bg-black/10 border-yellow-300/50 dark:border-white/10 hover:bg-yellow-300/10 dark:hover:bg-black/20 border backdrop-blur-lg transition-all duration-300 hover:scale-105 cursor-pointer"
                data-pointer
                >
                <img src={skill.icon} alt={`${skill.name} logo`} className="w-6 h-6" />
                <span className="text-sm">{skill.name}</span>
                </a>
            ))}
            </div>
        </GlassCard>
    </div>
  );
};

export default Home;
