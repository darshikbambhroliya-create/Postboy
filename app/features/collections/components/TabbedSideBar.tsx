"use client";

import React, { useState } from "react";
import { useCollections } from "../hooks/collection";
import {
  Archive,
  Clock,
  Code,
  ExternalLink,
  HelpCircle,
  Loader,
  Search,
  Share,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import CreateCollection from "./create-collection";
import DisplayCollection from "./DisplayCollection";
import EmptyCollections from "./empty-collection";

interface Props {
  currentWorkspace: {
    id: string;
    name: string;
  };
}

const TabbedSideBar = ({ currentWorkspace }: Props) => {
  const [isActive, SetIsActive] = useState("Collections");
  const [isModelOpen, SetIsModelOpen] = useState(false);

  const { data: collections, isPending } = useCollections(currentWorkspace.id);

  const SidebarItems = [
    {
      icon: Clock,
      label: "History",
      value: "history",
    },
    {
      icon: Archive,
      label: "Collections",
      value: "collections",
    },
    {
      icon: Share,
      label: "Share",
      value: "share",
    },
    {
      icon: Code,
      label: "Code",
      value: "code",
    },
  ];

  function RenderTabContent() {
    switch (isActive) {
      case "Collections":
        return (
          <div className="flex h-full min-h-0 flex-col bg-[#0b1120] text-zinc-100">
            {/* Header */}
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-800/80 bg-[#0d1422] px-3 sm:px-4">
              <div className="flex min-w-0 items-center gap-2">
                <Archive className="size-4 shrink-0 text-indigo-400" />

                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="max-w-[120px] truncate text-xs text-slate-400">
                    {currentWorkspace.name}
                  </span>

                  <span className="text-slate-700">/</span>

                  <span className="truncate text-xs font-semibold text-slate-200">
                    Collections
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  title="Help"
                  className="flex size-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-800 hover:text-slate-200">
                  <HelpCircle className="size-4" />
                </button>

                <button
                  title="Open externally"
                  className="flex size-8 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-800 hover:text-slate-200">
                  <ExternalLink className="size-4" />
                </button>
              </div>
            </div>

            {/* Search + Create */}
            <div className="flex shrink-0 items-center gap-2 border-b border-slate-800/60 bg-[#0b1120] px-3 py-3 sm:px-4">
              <div className="relative min-w-0 flex-1">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />

                <Input
                  placeholder="Enter the Collection Name"
                  className="h-9 w-full border-slate-800 bg-[#0d1422] pl-9 text-xs text-slate-200 placeholder:text-slate-600 focus-visible:border-indigo-500/40 focus-visible:ring-1 focus-visible:ring-indigo-500/20"
                />
              </div>

              <Button
                className="h-9 shrink-0 border border-indigo-400/20 bg-indigo-500/10 px-3 text-xs text-indigo-300 hover:border-indigo-400/40 hover:bg-indigo-500/20 hover:text-indigo-200"
                onClick={() => SetIsModelOpen(true)}>
                Create Collection
              </Button>

              <CreateCollection
                SetIsModelOpen={SetIsModelOpen}
                WorkspaceId={currentWorkspace.id}
                isModelOpen={isModelOpen}
              />
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-3">
              {isPending ? (
                <div className="flex h-full items-center justify-center">
                  <Loader className="size-5 animate-spin text-indigo-400" />
                </div>
              ) : collections?.success && collections.data.length > 0 ? (
                <DisplayCollection collections={collections.data} />
              ) : (
                <div className="flex min-h-full flex-col gap-3">
                  <div className="flex flex-1 items-center justify-center">
                    <EmptyCollections
                      onCreate={() => console.log("Imported collection")}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case "History":
        return (
          <div className="flex h-full min-h-0 flex-col bg-[#0b1120]">
            <div className="flex h-14 shrink-0 items-center gap-2 border-b border-slate-800/80 px-4">
              <Clock className="size-4 text-indigo-400" />
              <span className="text-xs font-semibold text-slate-200">
                History
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center p-6 text-center">
              <p className="text-xs text-slate-500">
                Your request history will appear here.
              </p>
            </div>
          </div>
        );

      case "Share":
        return (
          <div className="flex h-full min-h-0 flex-col bg-[#0b1120]">
            <div className="flex h-14 shrink-0 items-center gap-2 border-b border-slate-800/80 px-4">
              <Share className="size-4 text-indigo-400" />
              <span className="text-xs font-semibold text-slate-200">
                Share
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center p-6 text-center">
              <p className="text-xs text-slate-500">
                Workspace sharing options will appear here.
              </p>
            </div>
          </div>
        );

      case "Code":
        return (
          <div className="flex h-full min-h-0 flex-col bg-[#0b1120]">
            <div className="flex h-14 shrink-0 items-center gap-2 border-b border-slate-800/80 px-4">
              <Code className="size-4 text-indigo-400" />
              <span className="text-xs font-semibold text-slate-200">Code</span>
            </div>

            <div className="flex flex-1 items-center justify-center p-6 text-center">
              <p className="text-xs text-slate-500">
                Code generation options will appear here.
              </p>
            </div>
          </div>
        );

      default:
        return (
          <div className="flex h-full min-h-0 flex-col items-center justify-center bg-[#0b1120] text-center">
            <div className="mb-3 flex size-12 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/50">
              <Archive className="size-5 text-slate-600" />
            </div>

            <p className="text-xs font-medium text-slate-300">
              Nothing to display
            </p>

            <p className="mt-1 text-[11px] text-slate-500">
              Select a tab to get started.
            </p>
          </div>
        );
    }
  }

  return (
    <div className="flex h-full min-h-0 w-full min-w-0 overflow-hidden border-l border-slate-800/80 bg-[#090d16]">
      {/* Vertical Navigation */}
      <aside className="flex w-14.5 shrink-0 flex-col items-center border-r border-slate-800/80 bg-[#080c15] py-3">
        <div className="mb-5 flex size-9 items-center justify-center rounded-xl border border-indigo-400/15 bg-indigo-500/10">
          <Code className="size-4 text-indigo-400" />
        </div>

        <div className="flex flex-col gap-2">
          {SidebarItems.map(({ icon: Icon, label, value }) => {
            const active = isActive === label;

            return (
              <button
                key={value}
                onClick={() => SetIsActive(label)}
                title={label}
                className={`group relative flex size-9 items-center justify-center rounded-xl transition-all ${
                  active
                    ? "bg-indigo-500/15 text-indigo-300"
                    : "text-slate-600 hover:bg-slate-800/70 hover:text-slate-300"
                }`}>
                {active && (
                  <span className="absolute -left-[9px] h-5 w-[2px] rounded-r-full bg-indigo-400" />
                )}

                <Icon className="size-[17px] transition-transform group-hover:scale-110" />
              </button>
            );
          })}
        </div>

        <div className="mt-auto">
          <button
            title="Help"
            className="flex size-9 items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-800/70 hover:text-slate-300">
            <HelpCircle className="size-[17px]" />
          </button>
        </div>
      </aside>

      <main className="min-h-0 min-w-0 flex-1 overflow-hidden">
        <RenderTabContent />
      </main>
    </div>
  );
};

export default TabbedSideBar;
