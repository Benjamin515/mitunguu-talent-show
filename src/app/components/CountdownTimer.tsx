import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';

interface CountdownTimerProps {
  targetDate: Date;
  eventTitle: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownTimer({ targetDate, eventTitle }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();
      
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Calendar className="h-6 w-6 text-primary" />
        <div>
          <p className="font-semibold">Next Event</p>
          <p className="text-sm text-muted-foreground">{eventTitle}</p>
        </div>
      </div>
      
      <div className="flex gap-4">
        <div className="text-center">
          <div className="bg-primary text-primary-foreground rounded-lg px-4 py-2 min-w-[70px]">
            <p className="text-2xl font-bold">{timeLeft.days}</p>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Days</p>
        </div>
        <div className="text-center">
          <div className="bg-primary text-primary-foreground rounded-lg px-4 py-2 min-w-[70px]">
            <p className="text-2xl font-bold">{timeLeft.hours}</p>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Hours</p>
        </div>
        <div className="text-center">
          <div className="bg-primary text-primary-foreground rounded-lg px-4 py-2 min-w-[70px]">
            <p className="text-2xl font-bold">{timeLeft.minutes}</p>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Minutes</p>
        </div>
        <div className="text-center">
          <div className="bg-primary text-primary-foreground rounded-lg px-4 py-2 min-w-[70px]">
            <p className="text-2xl font-bold">{timeLeft.seconds}</p>
          </div>
          <p className="text-xs text-muted-foreground mt-1">Seconds</p>
        </div>
      </div>
    </div>
  );
}
