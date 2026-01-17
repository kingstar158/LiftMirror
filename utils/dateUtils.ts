
import { LifeStats } from '../types';

export const calculateLifeStats = (birthDateStr: string): LifeStats => {
  const birthDate = new Date(birthDateStr);
  const now = new Date();
  const deathDate = new Date(birthDate.getTime());
  deathDate.setFullYear(birthDate.getFullYear() + 100);

  const diffMs = now.getTime() - birthDate.getTime();
  const totalMs = deathDate.getTime() - birthDate.getTime();

  const daysPassed = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalDays = Math.floor(totalMs / (1000 * 60 * 60 * 24));
  const daysRemaining = totalDays - daysPassed;
  
  const currentAge = daysPassed / 365.25;
  const percentLived = (daysPassed / totalDays) * 100;

  const weeksLived = Math.floor(daysPassed / 7);
  const totalWeeks = 52 * 100; // Simplified 52 weeks per year for 100 years

  return {
    birthDate,
    currentAge,
    daysPassed,
    daysRemaining,
    totalDays,
    percentLived,
    weeksLived,
    totalWeeks
  };
};
