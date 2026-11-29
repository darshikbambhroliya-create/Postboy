"use client";

import { FolderPlus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

interface EmptyCollectionsProps {
  onCreate?: () => void;
}

export default function EmptyCollections({ onCreate }: EmptyCollectionsProps) {
  return (
    <Empty className="h-full">
      <EmptyHeader>
        <EmptyMedia
          variant="icon"
          className="size-12 rounded-xl border border-indigo-400/20 bg-indigo-500/10 text-indigo-400">
          <FolderPlus className="size-5" />
        </EmptyMedia>

        <EmptyTitle className="text-sm text-slate-200">
          No collections yet
        </EmptyTitle>

        <EmptyDescription className="text-xs text-slate-500">
          Create a collection to organize and save the requests in this
          workspace.
        </EmptyDescription>
      </EmptyHeader>

      {onCreate && (
        <EmptyContent>
          <Button
            type="button"
            size="sm"
            onClick={onCreate}
            className="border border-indigo-400/20 bg-indigo-500/10 text-xs text-indigo-300 hover:border-indigo-400/40 hover:bg-indigo-500/20 hover:text-indigo-200">
            <Plus className="size-3.5" />
            Import Collection
          </Button>
        </EmptyContent>
      )}
    </Empty>
  );
}
