"use client"

import React, { useState } from 'react';
import { Copy, Check, Code, FileCode } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CodeViewerProps {
  code: string;
  isGenerating: boolean;
}

export function CodeViewer({ code, isGenerating }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isGenerating && !code) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
        <div className="relative mb-8">
          <div className="absolute -inset-4 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
          <Code className="w-12 h-12 text-primary animate-bounce" />
        </div>
        <h3 className="text-xl font-headline mb-2">Synthesizing Implementation</h3>
        <p className="text-muted-foreground text-sm max-w-sm">
          Agent Mesh is generating code structure based on decomposed requirements...
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-[#0D1117]">
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/5 bg-black/20">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 text-accent" />
          <span className="text-xs font-mono font-medium text-muted-foreground">implementation.tsx</span>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleCopy}
          className="h-8 px-3 text-xs gap-2 hover:bg-white/5"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-accent" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy Code'}
        </Button>
      </div>
      
      <div className="flex-1 overflow-auto p-6 font-code text-[13px] leading-relaxed">
        <pre className="text-blue-100/90 whitespace-pre-wrap">
          {code || '// Agent implementation in progress...'}
        </pre>
      </div>
    </div>
  );
}
