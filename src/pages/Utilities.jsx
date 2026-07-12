import React from 'react';
import GlassCard from '../ui/GlassCard';
import UtilityButton from '../ui/UtilityButton';
import { File, Linkedin, Phone, Github, ArrowUpRight, Mail, Instagram, Book, SquareCode } from 'lucide-react';

const Utilities = () => (
  <div className="pt-24">
  <GlassCard className="border border-gray-300 dark:border-transparent">
      <h2 className="text-2xl font-bold mb-6 text-center cursor-text">Utilities</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 border-gray-300 dark:border-transparent">
  <UtilityButton label="Download CV" icon={<File size={20} />} href="/src/media/resume.pdf" download />
        <UtilityButton label="Go to my Linkedin" icon={<Linkedin size={20} />} href="https://www.linkedin.com/in/shrikrushna-karale-193a65bb/"/>
        <UtilityButton label="Book a meeting" icon={<Phone size={20} />} href="tel:+919130263326" />
        <UtilityButton label="See my Github" icon={<Github size={20} />} href="https://github.com/skrushna-sk" />
        <UtilityButton 
          label="Check my Geeks for Geeks" 
          icon={<SquareCode size={20} />}
          href="https://www.geeksforgeeks.org/user/skrushpovx/"
        />
        <UtilityButton label="Send me an e-mail" icon={<Mail size={20} />} href="mailto:skrushna.sk@gmail.com" />
        <UtilityButton label="Follow me on Instagram" icon={<Instagram size={20} />} href="https://www.instagram.com/skrushna.sk/" />
        <UtilityButton label="My current readings" subtitle="(only friends)" icon={<Book size={20} />} />
        <UtilityButton label="View source code of this website" subtitle="(only devs)" icon={<Github size={20} />} href="https://github.com/skrushna/portfolio-website" />
      </div>
    </GlassCard>
  </div>
);

export default Utilities;
