
import React, { useEffect, useState } from 'react';

const CursorEffect: React.FC = () => {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isActive, setIsActive] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const updateCursorPos = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      if (!isActive) setIsActive(true);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    document.addEventListener('mousemove', updateCursorPos);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    document.body.classList.add('hide-cursor');

    return () => {
      document.removeEventListener('mousemove', updateCursorPos);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.classList.remove('hide-cursor');
    };
  }, [isActive]);

  return (
    <div
      className={`cursor-dot ${isClicked ? 'scale-50' : 'animate-cursor'}`}
      style={{
        left: `${cursorPos.x}px`,
        top: `${cursorPos.y}px`,
        opacity: isActive ? 1 : 0,
        boxShadow: isClicked ? '0 0 15px rgba(139, 92, 246, 0.8)' : '0 0 10px rgba(139, 92, 246, 0.5)',
      }}
    />
  );
};

export default CursorEffect;
