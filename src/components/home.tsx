import { useEffect } from 'react';
import { motion } from 'framer-motion';
import ClockGreeting from './ClockGreeting';
import QuickLinks from './QuickLinks';
import MiniTodoWidget from './MiniTodoWidget';
import GoalTrackerRing from './GoalTrackerRing';
import NotesWidget from './NotesWidget';
import DailySummaryWidget from './DailySummaryWidget';
import { useStore } from '@/store/useStore';
import { Toaster } from '@/components/ui/toaster';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

function Home() {
  const { theme } = useStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <div className="min-h-screen w-full bg-background">
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-foreground mb-1">
            LifeBoard
          </h1>
          <p className="text-muted-foreground">Your Personal Workspace</p>
        </motion.div>

        {/* Dashboard Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-4 gap-4"
        >
          {/* Clock & Greeting - Full width */}
          <motion.div variants={itemVariants} className="lg:col-span-4">
            <ClockGreeting />
          </motion.div>

          {/* Daily Summary - Full width */}
          <motion.div variants={itemVariants} className="lg:col-span-4">
            <DailySummaryWidget />
          </motion.div>

          {/* Mini Todo - Reminders Only */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <MiniTodoWidget />
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <QuickLinks />
          </motion.div>

          {/* Goal Tracker */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <GoalTrackerRing />
          </motion.div>

          {/* Notes Widget */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <NotesWidget />
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-8 text-center text-xs text-muted-foreground"
        >
          <p>All data stored locally • Privacy-first design</p>
        </motion.div>
      </div>
      <Toaster />
    </div>
  );
}

export default Home;