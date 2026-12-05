"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";

import { Plus, Trash2, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

const keyValueSchema = z.object({
  items: z.array(
    z.object({
      key: z.string(),
      value: z.string(),
      enabled: z.boolean(),
    })
  ),
});

type KeyValueFormData = z.infer<typeof keyValueSchema>;

export interface KeyValueItem {
  key: string;
  value: string;
  enabled?: boolean;
}

interface KeyValueFormEditorProps {
  initialData?: KeyValueItem[];
  onSubmit: (data: KeyValueItem[]) => void;
  placeholder?: {
    key?: string;
    value?: string;
    description?: string;
  };
  className?: string;
}

const getFilteredItems = (items: KeyValueItem[]) =>
  items
    .filter(
      (item) => item.enabled !== false && (item.key.trim() || item.value.trim())
    )
    .map(({ key, value }) => ({ key, value }));

const KeyValueFormEditor: React.FC<KeyValueFormEditorProps> = ({
  initialData = [],
  onSubmit,
  placeholder = {
    key: "Key",
    value: "Value",
    description: "Description",
  },
  className,
}) => {
  const form = useForm<KeyValueFormData>({
    resolver: zodResolver(keyValueSchema),
    defaultValues: {
      items:
        initialData.length > 0
          ? initialData.map((item) => ({
              key: item.key,
              value: item.value,
              enabled: item.enabled ?? true,
            }))
          : [{ key: "", value: "", enabled: true }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "items",
  });

  // Keep latest callback
  const onSubmitRef = useRef(onSubmit);

  useEffect(() => {
    onSubmitRef.current = onSubmit;
  }, [onSubmit]);

  // Store last saved data to prevent duplicate saves
  const lastSavedRef = useRef(JSON.stringify(getFilteredItems(initialData)));

  // Debounce timer
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Autosave function
  const saveIfChanged = useCallback((items: KeyValueItem[]) => {
    const filteredItems = getFilteredItems(items);

    // Don't save incomplete enabled rows
    const hasInvalidRows = items.some(
      (item) =>
        item.enabled !== false &&
        ((item.key.trim() && !item.value.trim()) ||
          (!item.key.trim() && item.value.trim()))
    );

    if (hasInvalidRows) return;

    const serialized = JSON.stringify(filteredItems);

    if (serialized === lastSavedRef.current) return;

    lastSavedRef.current = serialized;
    onSubmitRef.current(filteredItems);
  }, []);

  // Watch form changes and autosave
  useEffect(() => {
    const subscription = form.watch((value) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      const items = (value.items ?? []) as KeyValueItem[];

      timerRef.current = setTimeout(() => {
        saveIfChanged(items);
      }, 500);
    });

    return () => {
      subscription.unsubscribe();

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [form, saveIfChanged]);

  // Add new row
  const addNewRow = () => {
    append({
      key: "",
      value: "",
      enabled: true,
    });
  };

  // Toggle row
  const toggleEnabled = (index: number) => {
    const currentValue = form.getValues(`items.${index}.enabled`);

    form.setValue(`items.${index}.enabled`, !currentValue, {
      shouldDirty: true,
    });
  };

  // Remove row
  const removeRow = (index: number) => {
    if (fields.length > 1) {
      remove(index);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      <Form {...form}>
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-zinc-400">
              {placeholder.description ?? "Key-Value Editor"}
            </h3>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={addNewRow}
              className="h-8 w-8 p-0 hover:bg-zinc-700">
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          {/* Fields */}
          <div className="space-y-2">
            {fields.map((field, index) => {
              const enabled = form.watch(`items.${index}.enabled`);

              return (
                <div
                  key={field.id}
                  className={cn(
                    "grid grid-cols-12 gap-3 rounded-lg border p-3 transition-all",
                    enabled
                      ? "border-zinc-700 bg-zinc-900"
                      : "border-zinc-800 bg-zinc-800/50 opacity-60"
                  )}>
                  {/* Key */}
                  <div className="col-span-4">
                    <FormField
                      control={form.control}
                      name={`items.${index}.key`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder={placeholder.key}
                              disabled={!enabled}
                              className="border-0 bg-transparent text-sm placeholder:text-zinc-500 focus-visible:ring-0"
                            />
                          </FormControl>
                          <FormMessage className="text-xs" />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Value */}
                  <div className="col-span-4">
                    <FormField
                      control={form.control}
                      name={`items.${index}.value`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder={placeholder.value}
                              disabled={!enabled}
                              className="border-0 bg-transparent text-sm placeholder:text-zinc-500 focus-visible:ring-0"
                            />
                          </FormControl>
                          <FormMessage className="text-xs" />
                        </FormItem>
                      )}
                    />
                  </div>

                  {/* Enable / Disable */}
                  <div className="col-span-2 flex items-center justify-center">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleEnabled(index)}
                      aria-label={enabled ? "Disable row" : "Enable row"}
                      className={cn(
                        "h-5 w-5 rounded-sm border-2 p-0",
                        enabled
                          ? "border-green-600 bg-green-600 text-white hover:bg-green-700"
                          : "border-red-500 text-red-500"
                      )}>
                      {enabled ? (
                        <Check className="h-3 w-3" />
                      ) : (
                        <X className="h-3 w-3" />
                      )}
                    </Button>
                  </div>

                  {/* Delete */}
                  <div className="col-span-2 flex items-center justify-center">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => removeRow(index)}
                      disabled={fields.length <= 1}
                      aria-label="Remove row"
                      className="h-5 w-5 p-0 text-red-400 hover:bg-red-900/20 hover:text-red-300">
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Autosave status */}
          <div className="flex justify-end pt-2">
            <span className="text-xs text-zinc-500">
              <span className="mr-1 text-green-500">●</span>
              Changes saved automatically
            </span>
          </div>
        </div>
      </Form>
    </div>
  );
};

export default KeyValueFormEditor;
