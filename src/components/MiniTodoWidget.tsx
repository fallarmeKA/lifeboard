import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { Badge } from '@/components/ui/badge';

export default function MiniTodoWidget() {
  const { tasks, updateTask } = useStore();

  const incompleteTasks = tasks.filter(t => !t.completed).slice(0, 5);

  const handleToggle = (taskId: string, completed: boolean) => {
    updateTask(taskId, { completed: !completed });
  };

  return (
    <Card className="p-6 bg-card border border-border shadow-sm rounded-2xl card-hover">
      <div className="flex items-center gap-2 mb-4">
        <CheckCircle2 className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">Reminders</h3>
      </div>
      
      <div className="space-y-2">
        <AnimatePresence>
          {incompleteTasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors group"
            >
              <Checkbox
                checked={task.completed}
                onCheckedChange={() => handleToggle(task.id, task.completed)}
                className="animate-checkmark"
              />
              <span className={`flex-1 text-sm ${task.completed ? 'line-through opacity-60' : ''}`}>
                {task.title}
              </span>
              {task.priority === 'high' && (
                <Badge variant="destructive" className="text-xs">High</Badge>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {incompleteTasks.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-8">No pending tasks</p>
        )}
      </div>
    </Card>
  );
}