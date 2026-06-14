import React, { useEffect, useState } from 'react';
import "./Progressbar.css";

const Progressbar = ({ index, activeIndex, duration }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, duration / 100);

    return () => clearInterval(interval);
  }, [activeIndex, duration]);

  const isActive = index === activeIndex;

  return (
    <div className={`progress-bar-container ${isActive ? "active" : ""}`}>
      <div
        className="progress-bar"
        style={{ width: `${isActive ? progress : 0}%` }}
      />
    </div>
  );
};

export default Progressbar;