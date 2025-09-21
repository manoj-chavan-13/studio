"use client";

import { useState, useEffect } from 'react';

type TimeUnit = {
  value: number;
  label: string;
};

const calculateTimeLeft = (endDate: Date) => {
  const difference = +endDate - +new Date();
  let timeLeft: TimeUnit[] = [];

  if (difference > 0) {
    timeLeft = [
      { value: Math.floor(difference / (1000 * 60 * 60 * 24)), label: 'Days' },
      { value: Math.floor((difference / (1000 * 60 * 60)) % 24), label: 'Hours' },
      { value: Math.floor((difference / 1000 / 60) % 60), label: 'Mins' },
      { value: Math.floor((difference / 1000) % 60), label: 'Secs' },
    ];
  } else {
    timeLeft = [
      { value: 0, label: 'Days' },
      { value: 0, label: 'Hours' },
      { value: 0, label: 'Mins' },
      { value: 0, label: 'Secs' },
    ];
  }

  return timeLeft;
};

export default function Countdown({ date }: { date: Date }) {
  const [timeLeft, setTimeLeft] = useState<TimeUnit[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(date));
    }, 1000);

    return () => clearInterval(timer);
  }, [date]);
  
  useEffect(() => {
    // Set initial value after mount to avoid hydration mismatch
    if (isMounted) {
        setTimeLeft(calculateTimeLeft(date));
    }
  }, [isMounted, date]);

  if (!isMounted) {
    return (
      <div className="flex justify-center gap-4 text-primary-foreground/80">
        {[
          { value: 0, label: 'Days' },
          { value: 0, label: 'Hours' },
          { value: 0, label: 'Mins' },
          { value: 0, label: 'Secs' },
        ].map((unit, index) => (
          <div key={index} className="flex flex-col items-center p-3 bg-white/5 rounded-lg min-w-[80px] border border-white/10">
            <span className="font-display text-4xl font-bold md:text-5xl text-foreground">--</span>
            <span className="text-sm uppercase tracking-wider">{unit.label}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex justify-center gap-4 md:gap-8 text-muted-foreground">
      {timeLeft.map((unit, index) => (
        <div key={index} className="flex flex-col items-center p-3 bg-white/5 rounded-lg min-w-[80px] border border-white/10">
          <span className="font-display text-4xl font-bold md:text-5xl text-foreground">
            {unit.value.toString().padStart(2, '0')}
          </span>
          <span className="text-sm uppercase tracking-wider">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}
