import React, { useState, useEffect } from 'react';
import { useComfortLearning } from '../../context/ComfortLearningContext';

export const ReadingPointerGuide: React.FC = () => {
  const { readingPointer } = useComfortLearning();
  const [mouseY, setMouseY] = useState<number>(-100);

  useEffect(() => {
    if (!readingPointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [readingPointer]);

  if (!readingPointer || mouseY < 0) return null;

  return (
    <div
      className="fixed left-0 right-0 pointer-events-none z-50 transition-all duration-75 ease-out"
      style={{
        top: `${mouseY - 18}px`,
        height: '36px',
      }}
    >
      {/* Top subtle hairline border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-primary/40" />
      {/* Soft highlight band */}
      <div className="w-full h-full bg-primary/[0.04]" />
      {/* Bottom subtle hairline border */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-primary/40" />
    </div>
  );
};
