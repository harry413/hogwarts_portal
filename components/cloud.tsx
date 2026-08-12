import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/* ─── Reusable Cloud/Fog Components ─── */

const CloudLayer = ({ delay, duration, y, opacity, blur, width, direction = 1 }) => {
  return (
    <motion.div
      className="absolute"
      style={{
        top: y,
        left: '-20%',
        width: width,
        height: '120px',
        filter: `blur(${blur}px)`,
        opacity: opacity,
      }}
      animate={{
        x: direction > 0 ? ['0%', '140%'] : ['140%', '0%'],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: 'linear',
        delay: delay,
      }}
    >
      <svg viewBox="0 0 800 200" className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`grad-${delay}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#e8e8e8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#d0d0d0" stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <ellipse cx="200" cy="100" rx="180" ry="60" fill={`url(#grad-${delay})`} />
        <ellipse cx="400" cy="90" rx="220" ry="70" fill={`url(#grad-${delay})`} opacity="0.8" />
        <ellipse cx="600" cy="100" rx="160" ry="55" fill={`url(#grad-${delay})`} />
        <ellipse cx="300" cy="110" rx="140" ry="50" fill={`url(#grad-${delay})`} opacity="0.7" />
        <ellipse cx="500" cy="105" rx="150" ry="55" fill={`url(#grad-${delay})`} opacity="0.6" />
      </svg>
    </motion.div>
  );
};

const FogBank = ({ top, left, width, height, opacity, duration, delay }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      top,
      left,
      width,
      height,
      background: `radial-gradient(ellipse at center, rgba(255,255,255,${opacity}) 0%, rgba(240,240,240,${opacity * 0.6}) 40%, transparent 80%)`,
      filter: 'blur(20px)',
    }}
    animate={{
      x: [0, 30, -20, 10, 0],
      scale: [1, 1.05, 0.98, 1.02, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  />
);

const MistLayer = ({ y, opacity, duration }) => (
  <motion.div
    className="absolute w-full"
    style={{
      top: y,
      height: '200px',
      background: `linear-gradient(to bottom, rgba(255,255,255,${opacity}) 0%, rgba(255,255,255,${opacity * 0.5}) 50%, transparent 100%)`,
      filter: 'blur(15px)',
    }}
    animate={{
      x: ['-10%', '10%'],
    }}
    transition={{
      duration,
      repeat: Infinity,
      repeatType: 'reverse',
      ease: 'easeInOut',
    }}
  />
);

const FloatingCloud = ({ size, x, y, duration, delay }) => (
  <motion.div
    className="absolute rounded-full"
    style={{
      width: size,
      height: size * 0.4,
      left: x,
      top: y,
      background: `radial-gradient(ellipse at center, rgba(255,255,255,0.85) 0%, rgba(245,245,245,0.5) 50%, transparent 80%)`,
      filter: 'blur(12px)',
    }}
    animate={{
      x: [0, 40, -30, 20, 0],
      y: [0, -15, 10, -5, 0],
      scale: [1, 1.08, 0.95, 1.03, 1],
    }}
    transition={{
      duration,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  />
);

/* ─── Interactive Spawn Overlay ─── */

const SpawnCloudOverlay = () => {
  const [clouds, setClouds] = useState([]);
  const [idCounter, setIdCounter] = useState(0);

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const size = 150 + Math.random() * 200;

    const newCloud = { id: idCounter, x, y, size };
    setClouds((prev) => [...prev, newCloud]);
    setIdCounter((c) => c + 1);

    setTimeout(() => {
      setClouds((prev) => prev.filter((c) => c.id !== newCloud.id));
    }, 8000);
  };

  return (
    <div className="absolute inset-0 cursor-pointer" onClick={handleClick}>
      {clouds.map((cloud) => (
        <motion.div
          key={cloud.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${cloud.x}%`,
            top: `${cloud.y}%`,
            width: cloud.size,
            height: cloud.size * 0.4,
            background:
              'radial-gradient(ellipse at center, rgba(255,255,255,0.9) 0%, rgba(245,245,245,0.6) 40%, transparent 80%)',
            filter: 'blur(15px)',
            transform: 'translate(-50%, -50%)',
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: [0, 0.8, 0.6, 0],
            scale: [0.5, 1.2, 1.4, 1.6],
            x: [0, 20, 50],
          }}
          transition={{ duration: 8, ease: 'easeOut' }}
        />
      ))}
      <div className="absolute bottom-4 right-4 text-white/50 text-sm">
        Click anywhere to spawn mist
      </div>
    </div>
  );
};

/* ─── Main Scene ─── */

export default function MysticValley() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div
      className="relative w-full h-screen overflow-hidden">
      

      {/* Sun rays */}
      <div
        className="absolute top-0 left-1/3 w-96 h-96 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,250,200,0.4) 0%, transparent 40%)',
          filter: 'blur(40px)',
        }}
      />

      {/* ═══ CLOUDS & FOG LAYERS ═══ */}

      {/* High altitude wispy clouds */}
      <CloudLayer delay={0} duration={80} y="8%" opacity={0.7} blur={2} width="140%" direction={1} />
      <CloudLayer delay={25} duration={95} y="5%" opacity={0.5} blur={3} width="120%" direction={-1} />

      {/* Mid-level clouds */}
      <CloudLayer delay={10} duration={70} y="25%" opacity={0.6} blur={4} width="160%" direction={1} />
      <CloudLayer delay={35} duration={85} y="22%" opacity={0.4} blur={5} width="130%" direction={-1} />

      {/* Valley fog banks — the key feature from the image */}
      <FogBank top="45%" left="5%" width="400px" height="80px" opacity={0.7} duration={20} delay={0} />
      <FogBank top="50%" left="30%" width="500px" height="100px" opacity={0.6} duration={25} delay={3} />
      <FogBank top="48%" left="60%" width="350px" height="70px" opacity={0.65} duration={22} delay={6} />
      <FogBank top="52%" left="75%" width="450px" height="90px" opacity={0.55} duration={28} delay={2} />

      {/* Low-lying mist near water */}
      <MistLayer y="60%" opacity={0.5} duration={15} />
      <MistLayer y="65%" opacity={0.4} duration={18} />
      <MistLayer y="70%" opacity={0.3} duration={20} />

      {/* Floating cloud clusters */}
      <FloatingCloud size={300} x="10%" y="40%" duration={18} delay={0} />
      <FloatingCloud size={250} x="70%" y="35%" duration={22} delay={4} />
      <FloatingCloud size={350} x="40%" y="55%" duration={20} delay={2} />
      <FloatingCloud size={200} x="85%" y="50%" duration={16} delay={6} />
      <FloatingCloud size={280} x="20%" y="60%" duration={24} delay={1} />

      {/* Foreground mist */}
      <div
        className="absolute bottom-0 w-full h-32"
        style={{
          background: 'linear-gradient(to top, rgba(255,255,255,0.5) 0%, transparent 100%)',
          filter: 'blur(20px)',
        }}
      />

      {/* Interactive overlay */}
      <SpawnCloudOverlay />

      
    </div>
  );
}