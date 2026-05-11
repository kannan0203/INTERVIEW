import React, { useState, useEffect } from 'react';
import { FiClock } from 'react-icons/fi';

const Timer = ({ timeLeft, onTimeUp }) => {
  useEffect(() => {
    if (timeLeft <= 0) {
      onTimeUp();
    }
  }, [timeLeft, onTimeUp]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isWarning = timeLeft <= 30;

  return (
    <div className={`flex items-center gap-2 text-2xl font-bold ${isWarning ? 'text-red-500' : 'text-green-500'}`}>
      <FiClock />
      <span>{String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}</span>
    </div>
  );
};

export default Timer;
