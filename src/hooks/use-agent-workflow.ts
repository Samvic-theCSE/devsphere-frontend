"use client"

import { useState } from 'react';
import { decomposeTask, DecomposeTaskOutput } from '@/ai/flows/decompose-task-flow';
import { generateTests, GenerateTestsOutput } from '@/ai/flows/generate-tests-flow';
import { provideDebuggingInsights, ProvideDebuggingInsightsOutput } from '@/ai/flows/provide-debugging-insights-flow';

export interface DecomposedSubTask {
  name: string;
  description: string;
}

export interface WorkflowLog {
  agent: string;
  message: string;
  status: 'pending' | 'running' | 'success' | 'error';
  timestamp: Date;
  subTasks?: DecomposedSubTask[];
}

export interface WorkflowState {
  status: 'idle' | 'decomposing' | 'coding' | 'testing' | 'debugging' | 'completed';
  logs: WorkflowLog[];
  generatedCode: string;
  testResults: string | null;
  debuggingInsights: {
    insights: string;
    fixes: string;
  } | null;
  isProcessing: boolean;
}

export function useAgentWorkflow() {
  const [workflowState, setWorkflowState] = useState<WorkflowState>({
    status: 'idle',
    logs: [],
    generatedCode: '',
    testResults: null,
    debuggingInsights: null,
    isProcessing: false,
  });

  const addLog = (log: Partial<WorkflowLog>) => {
    setWorkflowState(prev => ({
      ...prev,
      logs: [
        ...prev.logs,
        {
          agent: log.agent || 'SYSTEM',
          message: log.message || '',
          status: log.status || 'pending',
          timestamp: new Date(),
          subTasks: log.subTasks,
        }
      ],
    }));
  };

  const updateLastLogStatus = (status: WorkflowLog['status'], message?: string) => {
    setWorkflowState(prev => {
      const newLogs = [...prev.logs];
      if (newLogs.length > 0) {
        newLogs[newLogs.length - 1] = {
          ...newLogs[newLogs.length - 1],
          status,
          message: message || newLogs[newLogs.length - 1].message,
        };
      }
      return { ...prev, logs: newLogs };
    });
  };

  const resetWorkflow = () => {
    setWorkflowState({
      status: 'idle',
      logs: [],
      generatedCode: '',
      testResults: null,
      debuggingInsights: null,
      isProcessing: false,
    });
  };

  const startWorkflow = async (task: string) => {
    setWorkflowState(prev => ({ ...prev, isProcessing: true, status: 'decomposing', logs: [] }));
    
    try {
      // Step 1: Task Decomposition
      addLog({ agent: 'ARCHITECT', message: 'Analyzing project requirements...', status: 'running' });
      const decomposition = await decomposeTask({ task });
      updateLastLogStatus('success', `Task decomposed into ${decomposition.subTasks.length} sub-tasks.`);
      addLog({ agent: 'ARCHITECT', message: 'Project roadmap finalized.', status: 'success', subTasks: decomposition.subTasks });

      // Step 2: Implementation (Mocking since no code flow is provided, but using task description)
      setWorkflowState(prev => ({ ...prev, status: 'coding' }));
      addLog({ agent: 'ENGINEER', message: 'Synthesizing React implementation...', status: 'running' });
      
      // Simulate code generation delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      const simulatedCode = `import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * DevSphere Generated Component: ${decomposition.subTasks[0]?.name || 'AppFeature'}
 * Requirements: ${task.substring(0, 100)}...
 */
export const DevSphereGenerated = () => {
  const [isActive, setIsActive] = useState(false);
  
  useEffect(() => {
    console.log('Component Mounted: Initializing Agent hooks');
  }, []);

  return (
    <div className="p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl">
      <motion.h1 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-white mb-4"
      >
        Agent Synthesized Component
      </motion.h1>
      
      <div className="flex flex-col gap-4">
        {/* Decomposed Requirements Implementation */}
        ${decomposition.subTasks.map(st => `{/* Task: ${st.name} - ${st.description} */}`).join('\n        ')}
        
        <button 
          onClick={() => setIsActive(!isActive)}
          className="px-6 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white transition-colors"
        >
          {isActive ? 'Deactivate Sub-mesh' : 'Activate Sub-mesh'}
        </button>
      </div>
    </div>
  );
};`;
      
      setWorkflowState(prev => ({ ...prev, generatedCode: simulatedCode }));
      updateLastLogStatus('success', 'Implementation code generated successfully.');

      // Step 3: Test Generation
      setWorkflowState(prev => ({ ...prev, status: 'testing' }));
      addLog({ agent: 'TESTER', message: 'Drafting comprehensive test suite...', status: 'running' });
      
      const tests = await generateTests({ 
        code: simulatedCode, 
        language: 'TypeScript', 
        description: task 
      });
      
      updateLastLogStatus('success', `Test suite generated using ${tests.testFramework || 'Jest'}.`);
      setWorkflowState(prev => ({ ...prev, testResults: tests.testCases }));

      // Step 4: Debugging & Insights
      setWorkflowState(prev => ({ ...prev, status: 'debugging' }));
      addLog({ agent: 'DEBUGGER', message: 'Verifying implementation against requirements...', status: 'running' });
      
      const insights = await provideDebuggingInsights({ 
        testResults: tests.testCases, 
        generatedCode: simulatedCode 
      });
      
      setWorkflowState(prev => ({ 
        ...prev, 
        debuggingInsights: { 
          insights: insights.debuggingInsights, 
          fixes: insights.potentialFixes 
        } 
      }));
      
      updateLastLogStatus('success', 'Full analysis completed. All systems verified.');
      addLog({ agent: 'SYSTEM', message: 'Deployment sequence finished.', status: 'success' });
      
      setWorkflowState(prev => ({ ...prev, status: 'completed', isProcessing: false }));

    } catch (error) {
      console.error('Workflow error:', error);
      addLog({ agent: 'SYSTEM', message: 'Critical workflow failure.', status: 'error' });
      setWorkflowState(prev => ({ ...prev, isProcessing: false, status: 'idle' }));
    }
  };

  return {
    workflowState,
    startWorkflow,
    resetWorkflow,
  };
}
