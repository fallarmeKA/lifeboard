import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { useStore } from '@/store/useStore';
import { useToast } from '@/components/ui/use-toast';
import { 
  Moon, 
  Sun, 
  Download, 
  Upload, 
  Trash2, 
  Palette,
  Sparkles,
  User
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import confetti from 'canvas-confetti';

const ACCENT_COLORS = [
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Green', value: '#10b981' },
  { name: 'Orange', value: '#f59e0b' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Red', value: '#ef4444' },
];

export default function SettingsPage() {
  const { theme, setTheme, accentColor, setAccentColor, userName, setUserName } = useStore();
  const { toast } = useToast();
  const [tempUserName, setTempUserName] = useState(userName);
  const [reduceMotion, setReduceMotion] = useState(false);

  const handleThemeChange = (checked: boolean) => {
    const newTheme = checked ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark', checked);
    
    // Confetti celebration
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });

    toast({
      title: `${newTheme === 'dark' ? '🌙' : '☀️'} Theme Changed`,
      description: `Switched to ${newTheme} mode`,
    });
  };

  const handleAccentColorChange = (color: string) => {
    setAccentColor(color);
    document.documentElement.style.setProperty('--accent-color', color);
    
    toast({
      title: '🎨 Accent Color Updated',
      description: 'Your new color has been applied',
    });
  };

  const handleExportData = () => {
    const storeData = localStorage.getItem('lifeboard-storage');
    if (!storeData) {
      toast({
        title: 'No Data',
        description: 'No data to export',
        variant: 'destructive',
      });
      return;
    }

    const blob = new Blob([storeData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lifeboard-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: '✅ Data Exported',
      description: 'Your backup has been downloaded',
    });
  };

  const handleImportData = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const content = event.target?.result as string;
            localStorage.setItem('lifeboard-storage', content);
            
            toast({
              title: '✅ Data Imported',
              description: 'Refreshing to apply changes...',
            });
            
            setTimeout(() => window.location.reload(), 1500);
          } catch (error) {
            toast({
              title: '❌ Import Failed',
              description: 'Invalid backup file',
              variant: 'destructive',
            });
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleClearData = () => {
    localStorage.removeItem('lifeboard-storage');
    toast({
      title: '🗑️ Data Cleared',
      description: 'Refreshing app...',
    });
    setTimeout(() => window.location.reload(), 1000);
  };

  const handleSaveUserName = () => {
    if (tempUserName.trim()) {
      setUserName(tempUserName);
      toast({
        title: '✅ Name Updated',
        description: `Welcome, ${tempUserName}!`,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Settings</h1>
          <p className="text-muted-foreground">Customize your LifeBoard experience</p>
        </motion.div>

        <div className="space-y-6">
          {/* User Profile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <User className="w-5 h-5" />
                <h2 className="text-xl font-semibold">Profile</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="username">Your Name</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      id="username"
                      value={tempUserName}
                      onChange={(e) => setTempUserName(e.target.value)}
                      placeholder="Enter your name"
                    />
                    <Button onClick={handleSaveUserName}>Save</Button>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Appearance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <Palette className="w-5 h-5" />
                <h2 className="text-xl font-semibold">Appearance</h2>
              </div>
              
              <div className="space-y-6">
                {/* Dark Mode Toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                    <div>
                      <Label>Dark Mode</Label>
                      <p className="text-sm text-muted-foreground">Toggle dark theme</p>
                    </div>
                  </div>
                  <Switch
                    checked={theme === 'dark'}
                    onCheckedChange={handleThemeChange}
                  />
                </div>

                {/* Accent Color Picker */}
                <div>
                  <Label className="mb-3 block">Accent Color</Label>
                  <div className="grid grid-cols-6 gap-3">
                    {ACCENT_COLORS.map((color) => (
                      <motion.button
                        key={color.value}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAccentColorChange(color.value)}
                        className={`w-12 h-12 rounded-full transition-all ${
                          accentColor === color.value ? 'ring-4 ring-offset-2 ring-offset-background' : ''
                        }`}
                        style={{ 
                          backgroundColor: color.value,
                          ringColor: color.value
                        }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Reduce Motion */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-5 h-5" />
                    <div>
                      <Label>Reduce Motion</Label>
                      <p className="text-sm text-muted-foreground">Minimize animations</p>
                    </div>
                  </div>
                  <Switch
                    checked={reduceMotion}
                    onCheckedChange={setReduceMotion}
                  />
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Data Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-6">
              <h2 className="text-xl font-semibold mb-4">Data Management</h2>
              <div className="space-y-3">
                <Button 
                  onClick={handleExportData} 
                  variant="outline" 
                  className="w-full justify-start"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Data (Backup)
                </Button>
                
                <Button 
                  onClick={handleImportData} 
                  variant="outline" 
                  className="w-full justify-start"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Import Data (Restore)
                </Button>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="destructive" className="w-full justify-start">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Clear All Data
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete all your
                        tasks, expenses, notes, and settings from local storage.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleClearData}>
                        Yes, clear everything
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </Card>
          </motion.div>

          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10">
              <h2 className="text-xl font-semibold mb-2">About LifeBoard</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Your personal command center for managing tasks, expenses, and daily life.
                All data is stored locally in your browser for privacy and offline access.
              </p>
              <div className="flex gap-2 text-xs text-muted-foreground">
                <span>Version 1.0.0</span>
                <span>•</span>
                <span>Built with React + TypeScript</span>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
