import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { FileText } from 'lucide-react';

export default function NotesWidget() {
  const [note, setNote] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('quick_note');
    if (saved) setNote(saved);
  }, []);

  const handleNoteChange = (value: string) => {
    setNote(value);
    localStorage.setItem('quick_note', value);
  };

  return (
    <Card className="p-6 bg-card border border-border shadow-sm rounded-2xl card-hover">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="w-5 h-5 text-primary" />
        <h3 className="text-lg font-semibold">Quick Notes</h3>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Textarea
          placeholder="Jot down your thoughts..."
          value={note}
          onChange={(e) => handleNoteChange(e.target.value)}
          className="min-h-[140px] resize-none paper-texture bg-muted/30 border-border/50 focus:bg-card transition-colors"
        />
        <p className="text-xs text-muted-foreground mt-2">
          Auto-saved locally
        </p>
      </motion.div>
    </Card>
  );
}