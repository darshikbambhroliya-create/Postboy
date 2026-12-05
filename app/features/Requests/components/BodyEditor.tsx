"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";

import {
  RotateCcw,
  Copy,
  Check,
  Code,
  AlignLeft,
  FileText,
} from "lucide-react";

import { cn } from "@/lib/utils";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
});

const bodyEditorSchema = z.object({
  contentType: z.enum(["application/json", "text/plain"]),
  body: z.string().optional(),
});

type BodyEditorFormData = z.infer<typeof bodyEditorSchema>;

interface BodyEditorProps {
  initialData?: {
    contentType?: "application/json" | "text/plain";
    body?: string;
  };
  onSubmit: (data: BodyEditorFormData) => void;
  className?: string;
}

const BodyEditor: React.FC<BodyEditorProps> = ({
  initialData = {
    contentType: "application/json",
    body: "",
  },
  onSubmit,
  className,
}) => {
  const [copied, setCopied] = useState(false);

  const form = useForm<BodyEditorFormData>({
    resolver: zodResolver(bodyEditorSchema),
    defaultValues: {
      contentType: initialData.contentType || "application/json",
      body: initialData.body || "",
    },
  });

  const contentType = form.watch("contentType");
  const bodyValue = form.watch("body");

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onSubmitRef = useRef(onSubmit);

  useEffect(() => {
    onSubmitRef.current = onSubmit;
  }, [onSubmit]);

  const lastSavedRef = useRef(
    JSON.stringify({
      contentType: initialData.contentType || "application/json",
      body: initialData.body || "",
    })
  );

  // Autosave after 500ms
  useEffect(() => {
    const subscription = form.watch((values) => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }

      timerRef.current = setTimeout(() => {
        const data: BodyEditorFormData = {
          contentType: values.contentType || "application/json",
          body: values.body || "",
        };

        const serialized = JSON.stringify(data);

        if (serialized === lastSavedRef.current) return;

        lastSavedRef.current = serialized;
        onSubmitRef.current(data);
      }, 500);
    });

    return () => {
      subscription.unsubscribe();

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [form]);

  const handleEditorChange = (value?: string) => {
    form.setValue("body", value || "", {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const handleCopy = async () => {
    if (!bodyValue) return;

    try {
      await navigator.clipboard.writeText(bodyValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const handleFormat = () => {
    if (contentType !== "application/json" || !bodyValue) return;

    try {
      const formatted = JSON.stringify(JSON.parse(bodyValue), null, 2);

      form.setValue("body", formatted, {
        shouldDirty: true,
      });
    } catch {
      console.error("Invalid JSON format");
    }
  };

  const handleReset = () => {
    form.setValue("body", "", {
      shouldDirty: true,
    });
  };

  const contentTypeOptions = [
    {
      value: "application/json",
      label: "application/json",
      icon: Code,
    },
    {
      value: "text/plain",
      label: "text/plain",
      icon: FileText,
    },
  ] as const;

  return (
    <div className={cn("w-full", className)}>
      <Form {...form}>
        <div className="overflow-hidden rounded-lg border border-zinc-700 bg-zinc-900">
          
          <div className="flex items-center justify-between border-b border-zinc-700 bg-zinc-900 px-4 py-3">
            <div className="flex items-center gap-4">
              <h3 className="text-sm font-medium text-zinc-200">
                Raw Request Body
              </h3>

              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span>Content Type</span>

                <FormField
                  control={form.control}
                  name="contentType"
                  render={({ field }) => (
                    <FormItem>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}>
                        <FormControl>
                          <SelectTrigger className="h-7 w-[180px] border-zinc-600 bg-zinc-700 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>

                        <SelectContent className="border-zinc-600 bg-zinc-800">
                          {contentTypeOptions.map((option) => (
                            <SelectItem
                              key={option.value}
                              value={option.value}
                              className="text-xs">
                              <div className="flex items-center gap-2">
                                <option.icon className="h-3 w-3" />
                                <span>{option.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleFormat}
                className="h-7 px-2 text-xs text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200"
                title="Format JSON">
                <AlignLeft className="h-3 w-3" />
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                className="h-7 px-2 text-xs text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200"
                title="Copy content">
                {copied ? (
                  <Check className="h-3 w-3 text-green-400" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="h-7 px-2 text-xs text-zinc-400 hover:bg-zinc-700 hover:text-zinc-200"
                title="Clear content">
                <RotateCcw className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Monaco Editor */}
          <div className="relative h-80">
            <FormField
              control={form.control}
              name="body"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <MonacoEditor
                      height="320px"
                      value={field.value || ""}
                      language={
                        contentType === "application/json"
                          ? "json"
                          : "plaintext"
                      }
                      theme="vs-dark"
                      options={{
                        automaticLayout: true,
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        fontSize: 18,
                        lineNumbers: "on",
                        roundedSelection: false,
                        padding: { top: 16, bottom: 16 },
                        scrollbar: {
                          vertical: "visible",
                          horizontal: "visible",
                          useShadows: false,
                        },
                      }}
                      onChange={handleEditorChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-zinc-700 bg-zinc-900 px-4 py-3">
            <div className="text-xs text-zinc-400">
              Lines: {bodyValue?.split("\n").length || 0} | Characters:{" "}
              {bodyValue?.length || 0}
            </div>

            <span className="text-xs text-green-400">Auto-save enabled</span>
          </div>
        </div>
      </Form>
    </div>
  );
};

export default BodyEditor;
