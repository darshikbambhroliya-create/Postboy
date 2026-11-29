"use client";

import { Collapsible, CollapsibleTrigger } from "@/components/ui/collapsible";

import { Button } from "@/components/ui/button";

import {
  ChevronDown,
  ChevronRight,
  Folder,
  Pencil,
  Trash2,
  FilePlus,
} from "lucide-react";

import { useState } from "react";
import EditCollectionModel from "./EditCollectionModel";
import DeleteCollectionModel from "./DeleteCollectionModel";

interface Collection {
  id: string;
  name: string;
  workspaceId: string;
  createdAt: Date;
  updatedAt: Date;
}

interface Props {
  collections: Collection[];
}

const CollectionItem = ({ collection }: { collection: Collection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [isDelete, setIsDelete] = useState(false);

  return (
    <>
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
        <div className="flex w-full items-center justify-between gap-2 rounded-md p-1 transition-colors hover:bg-zinc-900">
          {/* Collection Name */}
          <CollapsibleTrigger className="min-w-0 flex-1">
            <div className="flex items-center gap-2 p-2 text-left">
              {isOpen ? (
                <ChevronDown className="size-4 shrink-0 text-zinc-400" />
              ) : (
                <ChevronRight className="size-4 shrink-0 text-zinc-400" />
              )}

              <Folder className="size-5 shrink-0 text-zinc-400" />

              <span className="truncate text-sm font-medium text-zinc-300">
                {collection.name}
              </span>
            </div>
          </CollapsibleTrigger>

          {/* Action Buttons */}
          <div className="flex shrink-0 items-center gap-1">
            {/* Add Request */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => console.log("Add Request:", collection.id)}
              title="Add Request"
              className="size-8 text-zinc-400 hover:bg-indigo-500/10 hover:text-indigo-400">
              <FilePlus className="size-4" />
            </Button>

            {/* Edit Collection */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsEdit(true)}
              title="Edit Collection"
              className="size-8 text-zinc-400 hover:bg-indigo-500/10 hover:text-indigo-400">
              <Pencil className="size-4" />
            </Button>

            {/* Delete Collection */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsDelete(true)}
              title="Delete Collection"
              className="size-8 text-zinc-400 hover:bg-red-500/10 hover:text-red-400">
              <Trash2 className="size-4" />
            </Button>
          </div>
        </div>
      </Collapsible>

      {/* Modals */}
      <EditCollectionModel
        isModelOpen={isEdit}
        SetIsModelOpen={setIsEdit}
        collectionId={collection.id}
        initialName={collection.name}
      />

      <DeleteCollectionModel
        isModelOpen={isDelete}
        SetIsModelOpen={setIsDelete}
        collectionId={collection.id}
      />
    </>
  );
};

const DisplayCollection = ({ collections }: Props) => {
  return (
    <div className="flex w-full flex-col gap-1">
      {collections.map((collection) => (
        <CollectionItem key={collection.id} collection={collection} />
      ))}
    </div>
  );
};

export default DisplayCollection;
