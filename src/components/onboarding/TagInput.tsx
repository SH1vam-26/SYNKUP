"use client";

import { useState, KeyboardEvent } from 'react';
import { useFormContext, useController } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { FormLabel, FormMessage } from '@/components/ui/form';

type TagInputProps = {
  name: 'skills';
  label: string;
};

export function TagInput({ name, label }: TagInputProps) {
  const { control } = useFormContext();
  const { field } = useController({ name, control });
  const [inputValue, setInputValue] = useState('');

  const tags = field.value || [];

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const newTag = inputValue.trim();
      if (newTag && !tags.includes(newTag)) {
        field.onChange([...tags, newTag]);
      }
      setInputValue('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    field.onChange(tags.filter((tag: string) => tag !== tagToRemove));
  };

  return (
    <div className="space-y-2">
        <FormLabel>{label}</FormLabel>
        <div className="flex items-center gap-2">
            <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a skill and press Enter"
            />
            <Button type="button" onClick={() => {
                const newTag = inputValue.trim();
                if (newTag && !tags.includes(newTag)) {
                    field.onChange([...tags, newTag]);
                }
                setInputValue('');
            }}>Add</Button>
        </div>
        <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag: string, index: number) => (
            <Badge key={index} variant="secondary" className="flex items-center gap-1">
                {tag}
                <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="rounded-full hover:bg-destructive/20"
                    aria-label={`Remove ${tag}`}
                >
                    <X className="h-3 w-3" />
                </button>
            </Badge>
            ))}
        </div>
        <FormMessage />
    </div>
  );
}
