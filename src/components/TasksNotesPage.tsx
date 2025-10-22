import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useStore } from '@/store/useStore';
import { Task } from '@/types/dashboard';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type TaskStatus = 'incomplete' | 'ongoing' | 'completed';

export default function TasksNotesPage() {
  const { tasks, addTask, updateTask, deleteTask } = useStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    priority: 'medium' as Task['priority'],
    status: 'incomplete' as TaskStatus,
  });

  const handleAddTask = () => {
    if (!newTask.title.trim()) return;

    addTask({
      id: Date.now().toString(),
      title: newTask.title,
      priority: newTask.priority,
      completed: newTask.status === 'completed',
      createdAt: new Date().toISOString(),
      order: tasks.length,
    });
    setNewTask({ title: '', priority: 'medium', status: 'incomplete' });
    setIsDialogOpen(false);
  };

  const incompleteTasks = tasks.filter(t => !t.completed && t.priority !== 'high');
  const ongoingTasks = tasks.filter(t => !t.completed && t.priority === 'high');
  const completedTasks = tasks.filter(t => t.completed);

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    if (newStatus === 'completed') {
      updateTask(taskId, { completed: true });
    } else if (newStatus === 'ongoing') {
      updateTask(taskId, { completed: false, priority: 'high' });
    } else {
      updateTask(taskId, { completed: false, priority: 'medium' });
    }
  };

  const TaskCard = ({ task, status }: { task: Task; status: TaskStatus }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      layout
    >
      <Card className="p-4 hover:shadow-md transition-all group">
        <div className="flex items-start gap-3">
          <GripVertical className="w-4 h-4 text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
          <div className="flex-1">
            <p className={`font-medium ${task.completed ? 'line-through opacity-60' : ''}`}>
              {task.title}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Select
                value={status}
                onValueChange={(value: TaskStatus) => handleStatusChange(task.id, value)}
              >
                <SelectTrigger className="w-32 h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="incomplete">Incomplete</SelectItem>
                  <SelectItem value="ongoing">On-going</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              {task.priority === 'high' && (
                <Badge variant="destructive" className="text-xs">High Priority</Badge>
              )}
            </div>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => deleteTask(task.id)}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Tasks</h1>
          <p className="text-muted-foreground">Organize and track your tasks</p>
        </motion.div>

        <div className="flex justify-end mb-6">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Task</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <Input
                  placeholder="Task title"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                />
                <Select
                  value={newTask.priority}
                  onValueChange={(value: Task['priority']) => setNewTask({ ...newTask, priority: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="high">High Priority</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={newTask.status}
                  onValueChange={(value: TaskStatus) => setNewTask({ ...newTask, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="incomplete">Incomplete</SelectItem>
                    <SelectItem value="ongoing">On-going</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleAddTask} className="w-full">Add Task</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="incomplete" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="incomplete">
              Incomplete ({incompleteTasks.length})
            </TabsTrigger>
            <TabsTrigger value="ongoing">
              On-going ({ongoingTasks.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({completedTasks.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="incomplete">
            <div className="space-y-3">
              <AnimatePresence>
                {incompleteTasks.map((task) => (
                  <TaskCard key={task.id} task={task} status="incomplete" />
                ))}
              </AnimatePresence>
              {incompleteTasks.length === 0 && (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">No incomplete tasks</p>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="ongoing">
            <div className="space-y-3">
              <AnimatePresence>
                {ongoingTasks.map((task) => (
                  <TaskCard key={task.id} task={task} status="ongoing" />
                ))}
              </AnimatePresence>
              {ongoingTasks.length === 0 && (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">No on-going tasks</p>
                </Card>
              )}
            </div>
          </TabsContent>

          <TabsContent value="completed">
            <div className="space-y-3">
              <AnimatePresence>
                {completedTasks.map((task) => (
                  <TaskCard key={task.id} task={task} status="completed" />
                ))}
              </AnimatePresence>
              {completedTasks.length === 0 && (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">No completed tasks</p>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}