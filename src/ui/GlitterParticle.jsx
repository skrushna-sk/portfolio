import React from 'react';
import { animated, useSpring } from '@react-spring/web';

const GlitterParticle = ({ x, y, id, onRest, isDarkMode }) => {
  const [props, api] = useSpring(() => ({
    from: { opacity: 1, scale: 1, x, y },
    to: { opacity: 0, scale: 0.5, x: x + (Math.random() - 0.5) * 50, y: y + (Math.random() - 0.5) * 50 },
    config: { duration: 1000 },
    onRest: onRest,
  }));

  const particleColor = isDarkMode ? 'bg-yellow-200/80' : 'bg-yellow-400';

  return (
    <animated.div
      style={{ ...props, left: props.x, top: props.y, position: 'absolute' }}
      className={`w-2 h-2 rounded-full ${particleColor} mix-blend-plus-lighter pointer-events-none -translate-x-1/2 -translate-y-1/2`}
    />
  );
};

export default GlitterParticle;
