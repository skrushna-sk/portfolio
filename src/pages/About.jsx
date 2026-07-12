import React from 'react';
import GlassCard from '../ui/GlassCard';
import SocialLink from '../ui/SocialLink';
import { Linkedin, Mail, Github, Instagram, File, SquareCode } from 'lucide-react';

const About = () => (
  <div className="space-y-6 pt-24">
    <GlassCard className="cursor-text">
      <h2 className="text-3xl font-bold mb-4">Bio</h2>
      <p className="text-gray-900/70 dark:text-white/70 leading-relaxed">
        Hello! I'm SHRIKRUSHNA, a software developer with a passion for creating clean,
        efficient, and beautiful user interfaces. My journey began with a curiosity for
        how things work on the web, which quickly evolved into a drive to build
        meaningful experiences for people. I thrive on problem-solving and love to
        explore new technologies to keep my skills sharp.
      </p>
    </GlassCard>
    <GlassCard className="cursor-text">
      <h2 className="text-3xl font-bold mb-4">Career</h2>
      <p className="text-gray-900/70 dark:text-white/70 leading-relaxed">
        My career has been focused on full-stack development, with a specialization in
        building robust modern applications. I have experience working with
        startups and larger companies, contributing to projects that span from
        e-commerce platforms to internal tools. My expertise includes architecting
        scalable systems, optimizing performance, and collaborating with design teams
        to bring vision to life.
      </p>
    </GlassCard>
    <GlassCard className="flex flex-col items-center text-center">
      <h2 className="text-3xl font-bold mb-4 cursor-text">Let's Start a Conversation</h2>
      <p className="text-gray-900/70 dark:text-white/70 max-w-lg mb-6 cursor-text">
        Drop me a message, let’s make something users will love.
      </p>
      <a
        href="mailto:skrushna.sk@gmail.com"
        className="text-lg font-bold text-gray-900 dark:text-white mb-2 cursor-pointer"
        data-pointer
      >
        skrushna.sk@gmail.com
      </a>
      <div className="flex flex-wrap justify-center space-x-4 mt-4">
        <SocialLink href="https://www.linkedin.com/in/shrikrushna-karale-193a65bb/" label="LinkedIn" icon={<Linkedin size={20} />} />
        <SocialLink href="mailto:skrushna.sk@gmail.com" label="Email" icon={<Mail size={20} />} />
        <SocialLink href="https://github.com/skrushna-sk" label="GitHub" icon={<Github size={20} />} />
        <SocialLink
          href="https://www.geeksforgeeks.org/user/skrushpovx/"
          label="Geeks for Geeks"
          icon={<SquareCode size={20} />}
        />
        <SocialLink href="https://www.instagram.com/skrushna.sk/" label="Instagram" icon={<Instagram size={20} />} />
      </div>
      <button className="mt-8 text-gray-900/70 dark:text-white/70 hover:text-gray-900 dark:hover:text-white transition-colors duration-300 cursor-pointer" data-pointer>
        love this website? just copy it
      </button>
    </GlassCard>
    <GlassCard>
      <h2 className="text-3xl font-bold mb-4 cursor-text">Download CV</h2>
      <a
        href="/src/media/resume.pdf"
        download
        className="inline-flex items-center justify-center p-3 rounded-xl border border-yellow-300/50 dark:border-white/10 bg-yellow-300/10 dark:bg-black/20 hover:bg-yellow-200/20 dark:hover:bg-black/30 transition-all duration-300 font-bold cursor-pointer hover:scale-105"
        data-pointer
      >
        <File size={20} className="mr-2" /> Download CV
      </a>
    </GlassCard>
  </div>
);

export default About;
