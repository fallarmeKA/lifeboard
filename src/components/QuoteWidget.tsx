import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
  { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
  { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair" },
  { text: "Success is not how high you have climbed, but how you make a positive difference to the world.", author: "Roy T. Bennett" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
];

export default function QuoteWidget() {
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem('quote_date');
    
    if (savedDate !== today) {
      const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(randomQuote);
      localStorage.setItem('quote_date', today);
      localStorage.setItem('daily_quote', JSON.stringify(randomQuote));
    } else {
      const saved = localStorage.getItem('daily_quote');
      if (saved) setQuote(JSON.parse(saved));
    }
  }, []);

  return (
    <Card className="p-6 bg-card border border-border shadow-sm rounded-2xl card-hover">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Daily Inspiration</h3>
        </div>
        <blockquote className="space-y-3">
          <motion.p 
            key={quote.text}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-base font-medium italic leading-relaxed"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            "{quote.text}"
          </motion.p>
          <footer className="text-sm text-muted-foreground font-medium">— {quote.author}</footer>
        </blockquote>
      </motion.div>
    </Card>
  );
}