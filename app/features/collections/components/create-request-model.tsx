"use client";

import React, { useState, useEffect } from "react";
import { Folder, Search } from "lucide-react";
import { toast } from "sonner";

import Model from "@/components/ui/model";
import { Button } from "@/components/ui/button";

import { REST_METHODS } from "@/lib/generated/prisma/enums";

import { useWorkspaceStore } from "../../layout/store";
import { useCollections } from "../hooks/collection";
import { useAddRequestToCollection } from "../../Requests/hooks/useRequest";

type SaveRequestToCollectionModalProps = {
  isModelOpen: boolean;
  SetIsModelOpen: (open: boolean) => void;
  requestData?: {
    name: string;
    method: REST_METHODS;
    url: string;
  };
  initialName?: string;
  collectionId?: string;
};

const SaveRequestToCollectionModal = ({
  isModelOpen,
  SetIsModelOpen,
  requestData = {
    name: "Untitled",
    url: "https://echo.hoppscotch.io",
    method: REST_METHODS.GET as REST_METHODS,
  },
  initialName = "Untitled",
  collectionId,
}: SaveRequestToCollectionModalProps) => {
  const [requestName, setRequestName] = useState(initialName);
  const [selectedCollectionId, setSelectedCollectionId] = useState(
    collectionId || ""
  );
  const [searchTerm, setSearchTerm] = useState("");

  const { selectedWorkspace } = useWorkspaceStore();

  const [selectedMethod, setSelectedMethod] = useState<REST_METHODS>(
    requestData.method
  );
  const {
    data: collectionsResponse,
    isLoading,
    isError,
  } = useCollections(selectedWorkspace?.id!);

  const collections =
    collectionsResponse?.success === true ? collectionsResponse.data : [];

  const { mutateAsync, isPending } =
    useAddRequestToCollection(selectedCollectionId);

  useEffect(() => {
    if (isModelOpen) {
      setRequestName(requestData.name || initialName);
      setSelectedCollectionId(collectionId || "");
      setSearchTerm("");
      setSelectedMethod(requestData.method);
    }
  }, [
    isModelOpen,
    requestData.name,
    requestData.method,
    initialName,
    collectionId,
  ]);

  useEffect(() => {
    if (!isModelOpen) return;
    if (collectionId) return;

    if (!selectedCollectionId && collections.length > 0) {
      setSelectedCollectionId(collections[0].id);
    }
  }, [isModelOpen, collections, collectionId, selectedCollectionId]);

  const requestColorMap: Record<REST_METHODS, string> = {
    [REST_METHODS.GET]: "text-green-500",
    [REST_METHODS.POST]: "text-indigo-500",
    [REST_METHODS.PUT]: "text-yellow-500",
    [REST_METHODS.DELETE]: "text-red-500",
    [REST_METHODS.PATCH]: "text-orange-500",
  };

  const filteredCollections = collections.filter((collection) =>
    collection.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedCollection = collections.find(
    (collection) => collection.id === selectedCollectionId
  );

  const hasCollectionError = isError || collectionsResponse?.success === false;

  const handleSubmit = async () => {
    if (isPending) return;

    if (!requestName.trim()) {
      toast.error("Please enter a request name");
      return;
    }

    if (!selectedCollectionId) {
      toast.error("Please select a collection");
      return;
    }

    try {
      await mutateAsync({
        url: requestData.url.trim(),
        methods: selectedMethod,
        name: requestName.trim(),
      });

      toast.success(
        `Request saved to "${
          selectedCollection?.name ?? "collection"
        }" collection`
      );

      SetIsModelOpen(false);
    } catch (error) {
      console.error("Failed to save request to collection:", error);

      toast.error("Failed to save request to collection");
    }
  };

  return (
    <Model
      title="Save Request"
      description="Choose a collection to organize and save your API request."
      isOpen={isModelOpen}
      onClose={() => SetIsModelOpen(false)}
      onSubmit={handleSubmit}
      submitText={isPending ? "Saving..." : "Save Request"}
      submitVariant="default">
      <div className="space-y-5">
        {/* Request details */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-zinc-400">
              REQUEST NAME
            </label>
            <span className="text-[11px] text-zinc-600">
              Give your request a name
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-zinc-700/80 bg-zinc-900/80 p-1.5 transition-colors focus-within:border-indigo-500/70 focus-within:ring-2 focus-within:ring-indigo-500/10">
            <input
              autoFocus
              value={requestName}
              onChange={(e) => setRequestName(e.target.value)}
              placeholder="e.g. Get all users"
              className="h-9 min-w-0 flex-1 bg-transparent px-3 text-sm text-zinc-100 placeholder:text-zinc-600 outline-none"
            />

            <span
              className={`shrink-0 rounded-lg border border-zinc-700 bg-zinc-800 px-2.5 py-1.5 text-[10px] font-bold ${requestColorMap[selectedMethod]}`}>
              {selectedMethod}
            </span>
          </div>
        </div>

        {/* Save destination */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-zinc-400">
              SAVE DESTINATION
            </label>

            <span className="rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[10px] text-zinc-500">
              {collections.length}{" "}
              {collections.length === 1 ? "collection" : "collections"}
            </span>
          </div>

          {/* Workspace breadcrumb */}
          <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/60 px-3.5 py-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10">
              <Folder className="h-4 w-4 text-indigo-400" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[10px] text-zinc-500">WORKSPACE</p>
              <p className="truncate text-sm font-medium text-zinc-200">
                {selectedWorkspace?.name || "Workspace"}
              </p>
            </div>

            <span className="text-zinc-600">/</span>

            <span className="text-xs text-zinc-400">Collections</span>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />

            <input
              type="text"
              placeholder="Search collections..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-10 w-full rounded-xl border border-zinc-800 bg-zinc-900/70 pl-10 pr-4 text-sm text-zinc-200 placeholder:text-zinc-600 outline-none transition-all focus:border-indigo-500/60 focus:ring-2 focus:ring-indigo-500/10"
            />
          </div>

          {/* Collection list */}
          <div className="max-h-56 space-y-1.5 overflow-y-auto rounded-xl border border-zinc-800/80 bg-zinc-950/40 p-2">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center gap-3 py-10">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-700 border-t-indigo-500" />
                <p className="text-xs text-zinc-500">Loading collections...</p>
              </div>
            ) : hasCollectionError ? (
              <div className="py-8 text-center">
                <p className="text-sm font-medium text-red-400">
                  Unable to load collections
                </p>
                <p className="mt-1 text-xs text-zinc-600">Please try again.</p>
              </div>
            ) : filteredCollections.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-9 text-center">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900">
                  <Folder className="h-5 w-5 text-zinc-500" />
                </div>

                <p className="text-sm font-medium text-zinc-300">
                  {searchTerm
                    ? "No matching collections"
                    : "No collections yet"}
                </p>

                <p className="mt-1 max-w-52 text-xs text-zinc-600">
                  {searchTerm
                    ? "Try another search term."
                    : "Create a collection first to organize your requests."}
                </p>
              </div>
            ) : (
              filteredCollections.map((collection) => {
                const isSelected = selectedCollectionId === collection.id;

                return (
                  <button
                    type="button"
                    key={collection.id}
                    onClick={() => setSelectedCollectionId(collection.id)}
                    className={`group flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-all duration-150 ${
                      isSelected
                        ? "border-indigo-500/40 bg-indigo-500/10"
                        : "border-transparent hover:border-zinc-800 hover:bg-zinc-900"
                    }`}>
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        isSelected
                          ? "bg-indigo-500/15 text-indigo-400"
                          : "bg-zinc-800 text-zinc-500 group-hover:text-zinc-300"
                      }`}>
                      <Folder className="h-4 w-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm font-medium ${
                          isSelected ? "text-indigo-300" : "text-zinc-200"
                        }`}>
                        {collection.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-500">
                        Collection
                      </p>
                    </div>

                    <div
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all ${
                        isSelected
                          ? "border-indigo-500 bg-indigo-500"
                          : "border-zinc-700 group-hover:border-zinc-500"
                      }`}>
                      {isSelected && (
                        <svg
                          viewBox="0 0 20 20"
                          fill="none"
                          className="h-3 w-3 text-white">
                          <path
                            d="m5 10 3 3 7-7"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Selected collection */}
        {selectedCollection && (
          <div className="flex items-center gap-3 rounded-xl border border-indigo-500/20 bg-indigo-500/[0.06] p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-500/15">
              <Folder className="h-4 w-4 text-indigo-400" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Selected collection
              </p>
              <p className="truncate text-sm font-medium text-indigo-300">
                {selectedCollection.name}
              </p>
            </div>

            <span className="rounded-md bg-indigo-500/10 px-2 py-1 text-[10px] font-semibold text-indigo-300">
              SELECTED
            </span>
          </div>
        )}

        {/* Request preview */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-zinc-400">
              REQUEST PREVIEW
            </label>
            <span className="text-[10px] text-zinc-600">REST API</span>
          </div>

          <div className="flex min-w-0 items-center gap-3 rounded-xl border border-zinc-800 bg-[#111113] p-3.5">
            <select
              value={selectedMethod}
              onChange={(e) =>
                setSelectedMethod(e.target.value as REST_METHODS)
              }
              className={`h-9 cursor-pointer rounded-lg border border-zinc-700 bg-zinc-800 px-2 text-xs font-bold outline-none focus:border-indigo-500 ${requestColorMap[selectedMethod]}`}>
              {Object.values(REST_METHODS).map((method) => (
                <option key={method} value={method}>
                  {method}
                </option>
              ))}
            </select>

            <span className="min-w-0 flex-1 truncate font-mono text-xs text-zinc-300">
              {requestData.url}
            </span>
          </div>
        </div>
      </div>
    </Model>
  );
};

export default SaveRequestToCollectionModal;
