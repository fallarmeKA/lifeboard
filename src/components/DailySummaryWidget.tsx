import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { TrendingUp, CheckCircle2, DollarSign } from 'lucide-react';
import { useStore } from '@/store/useStore';

export default function DailySummaryWidget() {
  const { tasks, expenses } = useStore();
  
  const today = new Date().toDateString();
  const todayTasks = tasks.filter(t => new Date(t.createdAt).toDateString() === today);
  const completedToday = todayTasks.filter(t => t.completed).length;
  const totalToday = todayTasks.length;
  
  const todayExpenses = expenses.filter(e => new Date(e.date).toDateString() === today);
  const spentToday = todayExpenses.reduce((sum, e) => sum + (e.amount > 0 ? e.amount : 0), 0);

  const getMessage = () => {
    if (totalToday === 0) return "Start your day by adding some tasks!";
    if (completedToday === totalToday) return "Amazing! You've completed all tasks today! 🎉";
    if (completedToday > totalToday / 2) return "Great progress! Keep it up! 💪";
    return "You've got this! Keep pushing forward! 🚀";
  };

  return (
    <Card className="p-6 bg-card border border-border shadow-sm rounded-2xl card-hover">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Daily Summary</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
            <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
            <div>
              <p className="text-2xl font-bold">{completedToday}/{totalToday}</p>
              <p className="text-xs text-muted-foreground">Tasks completed</p>
            </div>
          </div>
          
          {spentToday > 0 && (
            <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
              <DollarSign className="w-5 h-5 text-orange-500 mt-0.5" />
              <div>
                <p className="text-2xl font-bold">₱{spentToday.toFixed(0)}</p>
                <p className="text-xs text-muted-foreground">Spent today</p>
              </div>
            </div>
          )}
        </div>
        
        <motion.p
          key={getMessage()}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-muted-foreground mt-4 pt-4 border-t border-border"
        >
          {getMessage()}
        </motion.p>
      </motion.div>
    </Card>
  );
}