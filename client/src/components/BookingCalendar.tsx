import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import React, { useState } from 'react';

interface BookingCalendarProps {
  onDateSelect?: (date: Date) => void;
  unavailableDates?: Date[];
}

/**
 * BookingCalendar - Interactive date picker with availability management
 * Features: Month navigation, unavailable date highlighting, smooth animations
 */
export const BookingCalendar: React.FC<BookingCalendarProps> = ({
  onDateSelect,
  unavailableDates = [],
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const isDateUnavailable = (date: Date) => {
    return unavailableDates.some(
      (d) =>
        d.getFullYear() === date.getFullYear() &&
        d.getMonth() === date.getMonth() &&
        d.getDate() === date.getDate()
    );
  };

  const isPastDate = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const handlePrevMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1)
    );
  };

  const handleDateClick = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    if (!isDateUnavailable(date) && !isPastDate(date)) {
      setSelectedDate(date);
      onDateSelect?.(date);
    }
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyDays = Array.from({ length: firstDay }, (_, i) => i);

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4 },
    },
  };

  const dayVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (i: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        delay: i * 0.02,
        duration: 0.3,
      },
    }),
  };

  return (
    <motion.div
      className="bg-card p-8 rounded-none border border-border"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <motion.button
          onClick={handlePrevMonth}
          className="p-2 hover:bg-muted transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft size={20} />
        </motion.button>

        <h3 className="font-display text-2xl">
          {monthName} {year}
        </h3>

        <motion.button
          onClick={handleNextMonth}
          className="p-2 hover:bg-muted transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight size={20} />
        </motion.button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center font-serif text-sm text-muted-foreground">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {emptyDays.map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {days.map((day, idx) => {
          const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
          const isUnavailable = isDateUnavailable(date);
          const isPast = isPastDate(date);
          const isSelected =
            selectedDate &&
            selectedDate.getDate() === day &&
            selectedDate.getMonth() === currentDate.getMonth() &&
            selectedDate.getFullYear() === currentDate.getFullYear();

          return (
            <motion.button
              key={day}
              onClick={() => handleDateClick(day)}
              custom={idx}
              variants={dayVariants}
              initial="hidden"
              animate="visible"
              className={`p-2 text-center font-serif transition-all ${
                isSelected
                  ? 'bg-accent text-accent-foreground'
                  : isUnavailable || isPast
                    ? 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
                    : 'hover:bg-secondary text-foreground'
              }`}
              disabled={isUnavailable || isPast}
              whileHover={!isUnavailable && !isPast ? { scale: 1.1 } : {}}
              whileTap={!isUnavailable && !isPast ? { scale: 0.95 } : {}}
            >
              {day}
            </motion.button>
          );
        })}
      </div>

      {/* Legend */}
      <motion.div
        className="mt-8 pt-6 border-t border-border space-y-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex items-center gap-2 text-sm font-serif">
          <div className="w-4 h-4 bg-accent" />
          <span>Selected Date</span>
        </div>
        <div className="flex items-center gap-2 text-sm font-serif">
          <div className="w-4 h-4 bg-muted" />
          <span>Unavailable</span>
        </div>
      </motion.div>
    </motion.div>
  );
};
