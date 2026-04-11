"use client"

import React, { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2, Circle, AlertCircle, Loader2 } from 'lucide-react';
import { WorkflowLog } from '@/hooks/use-agent-workflow';

interface AgentFeedProps {
  logs: WorkflowLog[];
}

export function AgentFeed({ logs }: AgentFeedProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div 
      ref={scrollRef}
      className="flex-1 overflow-y-auto space-y-4 pr-2 scroll-smooth"
    >
      {logs.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-center py-12 border border-dashed border-border rounded-xl">
          <p className="text-xs text-muted-foreground max-w-[200px]">
            Ready for instructions. Initiate a task to see the multi-agent mesh in action.
          </p>
        </div>
      ) : (
        logs.map((log, index) => (
          <div 
            key={index} 
            className={cn(
              "p-4 rounded-xl border bg-card/50 transition-all animate-in fade-in slide-in-from-bottom-2",
              log.status === 'success' ? "border-accent/20" : "border-border"
            )}
          >
            <div className="flex items-start gap-3">
              <div className="mt-1">
                {log.status === 'running' && <Loader2 className="w-4 h-4 text-primary animate-spin" />}
                {log.status === 'success' && <CheckCircle2 className="w-4 h-4 text-accent" />}
                {log.status === 'error' && <AlertCircle className="w-4 h-4 text-destructive" />}
                {log.status === 'pending' && <Circle className="w-4 h-4 text-muted-foreground" />}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-wider",
                    log.status === 'success' ? "text-accent" : "text-primary"
                  )}>
                    {log.agent}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-mono">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
                <h3 className="text-sm font-medium leading-tight">{log.message}</h3>
                {log.subTasks && log.subTasks.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {log.subTasks.map((st, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-muted-foreground bg-secondary/50 p-2 rounded-md">
                        <div className="w-1 h-1 rounded-full bg-accent/50" />
                        <span className="font-medium text-foreground">{st.name}:</span>
                        <span className="truncate">{st.description}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
