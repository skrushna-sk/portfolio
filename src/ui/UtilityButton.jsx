import React from 'react';

const UtilityButton = ({ label, subtitle, icon, href, download }) => {
  const content = (
    <>
      <div className="p-3 bg-white/10 dark:bg-black/10 rounded-full border border-white/20 dark:border-white/10 transition-colors duration-300">
        {icon}
      </div>
      <div>
  <div className="font-light">{label}</div>
        {subtitle && <div className="text-sm text-gray-900/50 dark:text-white/50">{subtitle}</div>}
      </div>
    </>
  );

  const classes = "w-full text-left p-2 text-sm rounded-lg bg-yellow-100/10 dark:bg-black/10 hover:bg-yellow-200/20 dark:hover:bg-black/20 border border-yellow-300/40 dark:border-white/10 backdrop-blur-lg transition-all duration-300 flex items-center space-x-3 cursor-pointer hover:scale-105";

  if (href) {
    return (
      <a href={href} className={classes} data-pointer target="_blank" rel="noopener noreferrer" download={download}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} data-pointer>
      {content}
    </button>
  );
};

export default UtilityButton;
