"use client";

import { Lightbulb } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type SuggestionTooltipProps = {
  suggestion?: string | string[];
};

export function SuggestionTooltip({ suggestion }: SuggestionTooltipProps) {
  if (!suggestion || (Array.isArray(suggestion) && suggestion.length === 0)) {
    return null;
  }

  const suggestionText = Array.isArray(suggestion) ? suggestion.join(', ') : suggestion;

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="ml-2 cursor-help">
            <Lightbulb className="h-4 w-4 text-yellow-500" />
          </span>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs bg-accent text-accent-foreground">
          <p className="font-semibold mb-1">AI Suggestion:</p>
          <p>{suggestionText}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
