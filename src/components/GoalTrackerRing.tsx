import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Target } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function GoalTrackerRing() {
  const { tasks } = useStore();
  
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const percentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getMessage = () => {
    if (totalTasks === 0) return "Add tasks to track progress";
    if (percentage === 100) return "All done! Great work! 🎉";
    if (percentage >= 75) return "Almost there! Keep going!";
    if (percentage >= 50) return "You're halfway there!";
    return "Keep pushing forward!";
  };

  return (
    <Card className="p-6 bg-card border border-border shadow-sm rounded-2xl card-hover">
      <div className="flex items-center gap-2 mb-4">
        <Target className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">Progress</h3>
      </div>
      
      <div className="flex flex-col items-center">
        <div className="relative w-32 h-32">
          <svg className="transform -rotate-90 w-32 h-32">
            {/* Background circle */}
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-muted"
            />
            {/* Progress circle */}
            <motion.circle
              cx="64"
              cy="64"
              r="45"
              stroke="hsl(var(--primary))"
              strokeWidth="8"
              fill="transparent"
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "easeOut" }}
              style={{
                strokeDasharray: circumference,
              }}
            />
          </svg>
          
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              key={percentage}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-3xl font-bold text-primary"
            >
              {Math.round(percentage)}%
            </motion.span>
          </div>
        </div>
        
        <div className="mt-4 text-center">
          <p className="text-sm font-medium">
            {completedTasks} of {totalTasks} tasks
          </p>
          <motion.p 
            key={getMessage()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-muted-foreground mt-1"
          >
            {getMessage()}
          </motion.p>
        </div>
      </div>
    </Card>
  );
}