"use client";

import { useState } from "react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { Button } from "@/components/ui/button";

import {
  ChevronDown,
  ChevronRight,
  Folder,
  Pencil,
  Trash2,
  FilePlus,
  FileJson,
  Loader2,
} from "lucide-react";

import EditCollectionModel from "./EditCollectionModel";
import DeleteCollectionModel from "./DeleteCollectionModel";
import SaveRequestToCollectionModel from "./create-request-model";

import { useGetAllRequest } from "../../Requests/hooks/useRequest";
import { EditRequest } from "../../Requests/action/RequestAction";
import EditRequestComponent from "../../Requests/components/edit-req";
import DeleteRequestComponent from "../../Requests/components/delete-req";
import { useRequestPlaygroundStore } from "../../Requests/store/RequestStore";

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
  const [isCreateRequest, setIsCreateRequest] = useState(false);
  const [isEditRequest, setIsEditRequest] = useState(false);
  const [isDeleteRequest, setIsDeleteRequest] = useState(false);
  const {
    data: requestsResponse,
    isPending,
    isError,
  } = useGetAllRequest(collection.id);

  const requests =
    requestsResponse?.success === true ? requestsResponse.data : [];

  const [selectedRequest, setSelectedRequest] = useState<
    (typeof requests)[number] | null
  >(null);

  const { openRequestTab } = useRequestPlaygroundStore();
  // Safely extract requests
  // HTTP method colors
  const methodColors: Record<string, string> = {
    GET: "text-green-400",
    POST: "text-blue-400",
    PUT: "text-yellow-400",
    PATCH: "text-orange-400",
    DELETE: "text-red-400",
  };

  return (
    <>
      <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
        {/* Collection Header */}
        <div
          className={`group flex w-full items-center justify-between gap-2 rounded-lg border border-transparent p-1 transition-all ${
            isOpen ? "bg-zinc-900/80" : "hover:bg-zinc-900"
          }`}>
          {/* Collection Name */}
          <CollapsibleTrigger className="flex min-w-0 flex-1 items-center rounded-md p-2 text-left outline-none">
            <div className="flex min-w-0 items-center gap-2">
              {isOpen ? (
                <ChevronDown className="size-4 shrink-0 text-zinc-500" />
              ) : (
                <ChevronRight className="size-4 shrink-0 text-zinc-500" />
              )}

              <Folder
                className={`size-4 shrink-0 ${
                  isOpen ? "text-indigo-400" : "text-zinc-400"
                }`}
              />

              <span className="truncate text-sm font-medium text-zinc-300">
                {collection.name}
              </span>

              <span className="ml-1 rounded-md bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-500">
                {requests.length}
              </span>
            </div>
          </CollapsibleTrigger>

          {/* Action Buttons */}
          <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
            {/* Add Request */}
            <Button
              variant="ghost"
              size="icon"
              title="Add Request"
              onClick={(e) => {
                e.stopPropagation();
                setIsCreateRequest(true);
              }}
              className="size-7 text-zinc-500 hover:bg-indigo-500/10 hover:text-indigo-400">
              <FilePlus className="size-3.5" />
            </Button>

            {/* Edit */}
            <Button
              variant="ghost"
              size="icon"
              title="Edit Collection"
              onClick={(e) => {
                e.stopPropagation();
                setIsEdit(true);
              }}
              className="size-7 text-zinc-500 hover:bg-indigo-500/10 hover:text-indigo-400">
              <Pencil className="size-3.5" />
            </Button>

            {/* Delete */}
            <Button
              variant="ghost"
              size="icon"
              title="Delete Collection"
              onClick={(e) => {
                e.stopPropagation();
                setIsDelete(true);
              }}
              className="size-7 text-zinc-500 hover:bg-red-500/10 hover:text-red-400">
              <Trash2 className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Collection Content */}
        <CollapsibleContent>
          <div className="ml-4 border-l border-zinc-800 py-1 pl-3">
            {isPending ? (
              <div className="flex items-center gap-2 px-3 py-4 text-xs text-zinc-500">
                <Loader2 className="size-3.5 animate-spin" />
                Loading requests...
              </div>
            ) : isError || requestsResponse?.success === false ? (
              <div className="px-3 py-4 text-xs text-red-400">
                Failed to load requests.
              </div>
            ) : requests.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-zinc-800 px-3 py-6 text-center">
                <FileJson className="size-6 text-zinc-600" />

                <p className="text-xs text-zinc-500">
                  No requests in this collection
                </p>

                <button
                  onClick={() => setIsCreateRequest(true)}
                  className="text-xs font-medium text-indigo-400 transition-colors hover:text-indigo-300">
                  + Add your first request
                </button>
              </div>
            ) : (
              <div className="space-y-0.5">
                {requests.map((request) => (
                  <div
                    key={request.id}
                    className="group/request flex w-full items-center gap-3 rounded-md px-3 py-2 transition-colors hover:bg-zinc-800/80">
                    {/* Request Details */}
                    <button
                      type="button"
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      onClick={() =>
                        //@ts-ignore
                        openRequestTab({
                          ...request,
                          collectionId: collection.id,
                          workspaceId: collection.workspaceId,
                        })
                      }>
                      <FileJson className="size-3.5 shrink-0 text-zinc-600" />

                      <span
                        className={`w-12 shrink-0 text-[10px] font-bold ${
                          methodColors[request.methods] ?? "text-zinc-400"
                        }`}>
                        {request.methods}
                      </span>

                      <span className="min-w-0 flex-1 truncate text-xs text-zinc-400">
                        {request.name}
                      </span>
                    </button>

                    {/* Edit Button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Edit Request"
                      className="size-7 text-zinc-500 hover:text-indigo-400"
                      onClick={() => {
                        setSelectedRequest(request);
                        setIsEditRequest(true);
                      }}>
                      <Pencil className="size-3.5" />
                    </Button>

                    {/* Delete Button */}
                    <Button
                      variant="ghost"
                      size="icon"
                      title="Delete Request"
                      className="size-7 text-zinc-500 hover:text-red-400"
                      onClick={() => {
                        setSelectedRequest(request);
                        setIsDeleteRequest(true);
                      }}>
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CollapsibleContent>
      </Collapsible>
      {selectedRequest && (
        <EditRequestComponent
          isModelOpen={isEditRequest}
          SetIsModelOpen={setIsEditRequest}
          collectionId={collection.id}
          requestId={selectedRequest.id}
          initialName={selectedRequest.name}
          initialUrl={selectedRequest.url}
          initialMethod={selectedRequest.methods}
        />
      )}
      {selectedRequest && (
        <DeleteRequestComponent
          isModelOpen={isDeleteRequest}
          SetIsModelOpen={setIsDeleteRequest}
          collectionId={collection.id}
          requestId={selectedRequest.id}
        />
      )}

      <SaveRequestToCollectionModel
        isModelOpen={isCreateRequest}
        SetIsModelOpen={setIsCreateRequest}
        collectionId={collection.id}
      />

      {/* Edit Collection Modal */}
      <EditCollectionModel
        isModelOpen={isEdit}
        SetIsModelOpen={setIsEdit}
        collectionId={collection.id}
        initialName={collection.name}
      />

      {/* Delete Collection Modal */}
      <DeleteCollectionModel
        isModelOpen={isDelete}
        SetIsModelOpen={setIsDelete}
        collectionId={collection.id}
        workspaceId={collection.workspaceId}
      />
    </>
  );
};

const DisplayCollection = ({ collections }: Props) => {
  if (!collections || collections.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <Folder className="mb-3 size-8 text-zinc-700" />

        <p className="text-sm font-medium text-zinc-400">No collections yet</p>

        <p className="mt-1 text-xs text-zinc-600">
          Create a collection to organize your requests.
        </p>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-1">
      {collections.map((collection) => (
        <CollectionItem key={collection.id} collection={collection} />
      ))}
    </div>
  );
};

export default DisplayCollection;
