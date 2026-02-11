"use client";

import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

const messages = [
  "Warming up the AI engine...",
  "Analyzing resume structure...",
  "Extracting personal information...",
  "Identifying educational background...",
  "Scanning for skills and technologies...",
  "Looking for project highlights...",
  "Parsing work experience...",
  "Finalizing your profile...",
];

export function ScanningAnimation() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <div className="flex flex-col items-center text-center p-8">
        <Loader2 className="h-16 w-16 text-primary animate-spin mb-8" />
        <h2 className="text-2xl font-bold text-primary mb-2 font-headline">Parsing Your Resume</h2>
        <div className="h-8">
            <p className="text-lg text-muted-foreground transition-opacity duration-500">
                {messages[currentMessageIndex]}
            </p>
        </div>
      </div>
    </div>
  );
}
