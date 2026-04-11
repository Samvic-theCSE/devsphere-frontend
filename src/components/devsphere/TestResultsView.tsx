"use client"

import React from 'react';
import { BadgeCheck, Bug, Search, AlertCircle, Info, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { DecomposedSubTask } from '@/hooks/use-agent-workflow';

interface TestResultsViewProps {
  testResults: string | null;
  debuggingInsights: {
    insights: string;
    fixes: string;
  } | null;
  isProcessing: boolean;
}

export function TestResultsView({ testResults, debuggingInsights, isProcessing }: TestResultsViewProps) {
  if (isProcessing && !testResults) {
    return (
      <div className="p-6 space-y-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 w-32 bg-secondary rounded" />
          <div className="h-24 w-full bg-secondary rounded-xl" />
          <div className="h-40 w-full bg-secondary rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-8 animate-in fade-in duration-700">
      {/* Test Execution Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BadgeCheck className="w-4 h-4 text-accent" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">Test Execution Summary</h2>
        </div>

        {testResults ? (
          <div className="bg-secondary/40 border border-border rounded-xl p-4 font-code text-[11px] leading-tight overflow-hidden">
            <div className="flex items-center gap-2 mb-3 text-accent border-b border-accent/10 pb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span className="font-bold">SUITE: UNIT_TEST_RUNNER v2.4</span>
            </div>
            <pre className="text-muted-foreground whitespace-pre-wrap">
              {testResults}
            </pre>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-8 border border-dashed border-border rounded-xl opacity-50">
            <Search className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-xs text-center">No test data available</p>
          </div>
        )}
      </section>

      {/* Debugging Insights Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Bug className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">AI Debugging Insights</h2>
        </div>

        {debuggingInsights ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-primary/20 bg-primary/5">
              <div className="flex items-center gap-2 mb-2">
                <Info className="w-4 h-4 text-primary" />
                <h3 className="text-xs font-bold uppercase text-primary">Root Cause Analysis</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {debuggingInsights.insights}
              </p>
            </div>

            <div className="p-4 rounded-xl border border-accent/20 bg-accent/5">
              <div className="flex items-center gap-2 mb-2">
                <BadgeCheck className="w-4 h-4 text-accent" />
                <h3 className="text-xs font-bold uppercase text-accent">Suggested Fixes</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground italic">
                {debuggingInsights.fixes}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-8 border border-dashed border-border rounded-xl opacity-50">
            <AlertCircle className="w-8 h-8 text-muted-foreground mb-2" />
            <p className="text-xs text-center">Analysis pending test execution</p>
          </div>
        )}
      </section>
    </div>
  );
}
