import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Calendar } from 'lucide-react';

export default function MiniCalendar() {
  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const monthName = today.toLocaleDateString('en-US', { month: 'long' });
  const date = today.getDate();
  const year = today.getFullYear();

  return (
    <Card className="p-6 bg-card border border-border shadow-sm rounded-2xl card-hover">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">Today</h3>
      </div>
      
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div
          animate={{ scale: [1, 1.01, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-6xl font-bold text-primary mb-2"
        >
          {date}
        </motion.div>
        <p className="text-lg font-semibold">{dayName}</p>
        <p className="text-sm text-muted-foreground">{monthName} {year}</p>
      </motion.div>
    </Card>
  );
}