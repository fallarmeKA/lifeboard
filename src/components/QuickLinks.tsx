import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useStore } from '@/store/useStore';
import { Plus, ExternalLink, Trash2, Link as LinkIcon } from 'lucide-react';

export default function QuickLinks() {
  const { quickLinks, addQuickLink, deleteQuickLink } = useStore();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newLink, setNewLink] = useState({ title: '', url: '', icon: '🔗' });

  const handleAddLink = () => {
    if (!newLink.title.trim() || !newLink.url.trim()) return;

    addQuickLink({
      id: Date.now().toString(),
      ...newLink,
    });
    setNewLink({ title: '', url: '', icon: '🔗' });
    setIsDialogOpen(false);
  };

  return (
    <Card className="p-6 bg-card border border-border shadow-sm rounded-2xl card-hover">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <LinkIcon className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Quick Links</h3>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" variant="outline">
              <Plus className="w-4 h-4" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Quick Link</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <Input
                placeholder="Title"
                value={newLink.title}
                onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
              />
              <Input
                placeholder="URL (https://...)"
                value={newLink.url}
                onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
              />
              <Input
                placeholder="Icon (emoji)"
                value={newLink.icon}
                onChange={(e) => setNewLink({ ...newLink, icon: e.target.value })}
                maxLength={2}
              />
              <Button onClick={handleAddLink} className="w-full">Add Link</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <AnimatePresence>
          {quickLinks.map((link, index) => (
            <motion.div
              key={link.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ y: -3 }}
            >
              <Card className="group relative p-3 hover:shadow-md transition-all bg-muted/30 border-border/50">
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2"
                >
                  <span className="text-2xl">{link.icon}</span>
                  <span className="text-xs font-medium text-center line-clamp-1">{link.title}</span>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-40 transition-opacity" />
                </a>
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity h-5 w-5 p-0"
                  onClick={(e) => {
                    e.preventDefault();
                    deleteQuickLink(link.id);
                  }}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Card>
  );
}