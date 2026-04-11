"use client"

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Send, Loader2 } from 'lucide-react';

interface TaskInputProps {
  onTaskSubmit: (task: string) => void;
  isProcessing: boolean;
}

export function TaskInput({ onTaskSubmit, isProcessing }: TaskInputProps) {
  const [task, setTask] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (task.trim() && !isProcessing) {
      onTaskSubmit(task);
      setTask('');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles className="w-4 h-4 text-primary" />
        <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">New Development Task</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-accent/50 rounded-xl blur opacity-25 group-focus-within:opacity-50 transition duration-1000 group-focus-within:duration-200"></div>
        <div className="relative">
          <Textarea 
            placeholder="Describe your component or feature (e.g., 'Create a reusable React modal component with animation hooks and tailwind styling...')"
            className="min-h-[120px] bg-[#1a1d21] border-border resize-none focus-visible:ring-primary/50 font-body text-sm leading-relaxed"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            disabled={isProcessing}
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <Button 
              size="sm" 
              type="submit"
              disabled={isProcessing || !task.trim()}
              className="rounded-full px-6 bg-primary hover:bg-primary/90 text-white font-medium shadow-lg transition-all active:scale-95"
            >
              {isProcessing ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : (
                <Send className="w-4 h-4 mr-2" />
              )}
              {isProcessing ? 'Processing' : 'Deploy Agents'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
