'use client';

import { useState, useEffect } from 'react';

const TARGET_DATE_2026 = new Date(2026, 11, 23, 0, 0, 0, 0);

export function isPastTargetDate(forcePastDate = false): boolean {
  return forcePastDate || Date.now() >= TARGET_DATE_2026.getTime();
}

interface CountdownProps {
  forcePastDate?: boolean;
}

export default function Countdown({ forcePastDate = false }: CountdownProps) {
  const [unlocked, setUnlocked] = useState(() => isPastTargetDate(forcePastDate));
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (isPastTargetDate(forcePastDate)) {
      setUnlocked(true);
      return;
    }

    setUnlocked(false);

    const calculateTimeLeft = () => {
      const difference = TARGET_DATE_2026.getTime() - Date.now();

      if (difference <= 0) {
        setUnlocked(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return true;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
      return false;
    };

    if (calculateTimeLeft()) {
      return;
    }

    const timer = setInterval(() => {
      if (calculateTimeLeft()) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [forcePastDate]);

  if (unlocked) {
    return (
      <div style={styles.celebration}></div>
    );
  }

  return (
    <div className="advent-grid">
      <div style={styles.timeBox}>
        <span style={styles.number}>{timeLeft.days}</span>
        <span style={styles.label}>Days</span>
      </div>
      <div style={styles.timeBox}>
        <span style={styles.number}>{String(timeLeft.hours).padStart(2, '0')}</span>
        <span style={styles.label}>Hours</span>
      </div>
      <div style={styles.timeBox}>
        <span style={styles.number}>{String(timeLeft.minutes).padStart(2, '0')}</span>
        <span style={styles.label}>Minutes</span>
      </div>
      <div style={styles.timeBox}>
        <span style={styles.number}>{String(timeLeft.seconds).padStart(2, '0')}</span>
        <span style={styles.label}>Seconds</span>
      </div>
    </div>
  );
}

const styles = {
  timeBox: {
    backgroundColor: '#eaf4f1',
    border: '2px solid #1b4d3e',
    borderRadius: '16px',
    padding: '12px 6px',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    fontSize: '1.8rem',
    fontWeight: 700,
    color: '#1b4d3e',
    lineHeight: 1.1,
  },
  label: {
    fontSize: '0.7rem',
    textTransform: 'uppercase' as const,
    color: '#2c3e50',
    marginTop: '4px',
    fontWeight: 700,
    letterSpacing: '1px',
  },
  celebration: {
    color: '#d42426'
  },
};