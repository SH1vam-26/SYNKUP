"use client";

import { useFieldArray, useFormContext } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FormField, FormItem, FormControl, FormMessage, FormLabel } from '@/components/ui/form';
import { Plus, Trash2 } from 'lucide-react';

type DynamicFieldArrayProps = {
  name: 'projects' | 'experience';
  label: string;
  placeholder: string;
};

export function DynamicFieldArray({ name, label, placeholder }: DynamicFieldArrayProps) {
  const { control } = useFormContext();
  const { fields, append, remove } = useFieldArray({
    control,
    name,
  });

  return (
    <div className="space-y-4">
      <FormLabel>{label}</FormLabel>
      {fields.map((item, index) => (
        <FormField
          key={item.id}
          control={control}
          name={`${name}.${index}.value`}
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center gap-2">
                <FormControl>
                  <Input placeholder={`${placeholder} #${index + 1}`} {...field} />
                </FormControl>
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  onClick={() => remove(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
      ))}
      <Button
        type="button"
        variant="outline"
        onClick={() => append({ value: '' })}
      >
        <Plus className="mr-2 h-4 w-4" />
        Add {label.slice(0, -1)}
      </Button>
    </div>
  );
}
