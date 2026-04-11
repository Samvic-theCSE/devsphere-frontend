"use client"

import React, { useState } from 'react';
import { TaskInput } from './TaskInput';
import { AgentFeed } from './AgentFeed';
import { CodeViewer } from './CodeViewer';
import { TestResultsView } from './TestResultsView';
import { useAgentWorkflow } from '@/hooks/use-agent-workflow';
import { Terminal, Cpu, Layout, Github } from 'lucide-react';

export function DevSphereDashboard() {
  const { 
    workflowState, 
    startWorkflow, 
    resetWorkflow 
  } = useAgentWorkflow();

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#14171A]">
      {/* Header */}
      <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card/30 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30 blue-glow">
            <Cpu className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold font-headline tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary animate-pulse-subtle">
              DevSphere AI
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Multi-Agent Development Mesh</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-xs border border-border">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
            <span className="text-muted-foreground">Systems Online: 4 Agents Ready</span>
          </div>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
            <Github className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>
      </header>

      {/* Main Content Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Input & Feed */}
        <div className="w-full md:w-[400px] lg:w-[450px] border-r border-border flex flex-col bg-card/20 overflow-hidden">
          <div className="p-6 shrink-0">
            <TaskInput 
              onTaskSubmit={startWorkflow} 
              isProcessing={workflowState.isProcessing} 
            />
          </div>
          
          <div className="flex-1 overflow-hidden flex flex-col px-6 pb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-accent" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-accent">Agent Activity Feed</h2>
              </div>
              {workflowState.logs.length > 0 && (
                <button 
                  onClick={resetWorkflow}
                  className="text-[10px] text-muted-foreground hover:text-foreground underline transition-colors"
                >
                  Clear Session
                </button>
              )}
            </div>
            <AgentFeed logs={workflowState.logs} />
          </div>
        </div>

        {/* Center/Right Panel: Workspace */}
        <div className="flex-1 flex flex-col overflow-hidden bg-background">
          {workflowState.status === 'idle' ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center opacity-60">
              <div className="w-24 h-24 rounded-full border-2 border-dashed border-border flex items-center justify-center mb-6">
                <Layout className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-headline mb-3">Workspace Awaiting Tasks</h3>
              <p className="max-w-md text-muted-foreground">
                Define your project requirements in the left panel to activate the AI agent mesh. 
                DevSphere will architect, implement, and verify your code automatically.
              </p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col h-full">
              {/* Tab Navigation (Simulation) */}
              <div className="h-12 border-b border-border flex items-center px-4 gap-4 bg-card/40">
                <div className="text-xs font-semibold px-4 py-2 border-b-2 border-primary text-primary cursor-default">
                  Generated Code
                </div>
                {workflowState.testResults && (
                  <div className="text-xs font-semibold px-4 py-2 text-muted-foreground hover:text-foreground cursor-pointer">
                    Unit Tests
                  </div>
                )}
              </div>

              {/* Workspace Content */}
              <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
                {/* Code Viewer */}
                <div className="flex-1 overflow-hidden border-r border-border">
                  <CodeViewer 
                    code={workflowState.generatedCode} 
                    isGenerating={workflowState.isProcessing && !workflowState.generatedCode}
                  />
                </div>

                {/* Tests & Insights */}
                <div className="w-full lg:w-[450px] overflow-y-auto bg-card/10">
                  <TestResultsView 
                    testResults={workflowState.testResults}
                    debuggingInsights={workflowState.debuggingInsights}
                    isProcessing={workflowState.isProcessing}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
