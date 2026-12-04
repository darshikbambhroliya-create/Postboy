"use client";

import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import { REST_METHODS } from "@/lib/generated/prisma/enums";
import Model from "@/components/ui/model";
import { useEditRequest } from "../hooks/useRequest";

interface Props {
  isModelOpen: boolean;
  SetIsModelOpen: (value: boolean) => void;
  collectionId: string;
  requestId: string;
  initialName: string;
  initialUrl: string;
  initialMethod: REST_METHODS;
}

const EditRequestComponent = ({
  isModelOpen,
  SetIsModelOpen,
  collectionId,
  requestId,
  initialName,
  initialUrl,
  initialMethod,
}: Props) => {
  const [name, setName] = useState(initialName);
  const [url, setUrl] = useState(initialUrl);
  const [method, setMethod] = useState<REST_METHODS>(initialMethod);

  const { mutateAsync, isPending } = useEditRequest(collectionId);

  useEffect(() => {
    if (isModelOpen) {
      setName(initialName);
      setUrl(initialUrl);
      setMethod(initialMethod);
    }
  }, [isModelOpen, initialName, initialUrl, initialMethod]);

  async function handleEdit() {
    if (!name.trim() || !url.trim()) {
      toast.error("Name and URL are required");
      return;
    }

    try {
      const response = await mutateAsync({
        id: requestId,
        value: {
          name,
          url,
          methods: method,
        },
      });

      if (response.success) {
        toast.success("Request updated successfully");
        SetIsModelOpen(false);
      } else {
        toast.error(response.message || "Failed to update request");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  }
  return (
    <Model
      title="Edit Request"
      description="Update your request details."
      isOpen={isModelOpen}
      onClose={() => SetIsModelOpen(false)}
      onSubmit={handleEdit}
      submitText={isPending ? "Updating..." : "Update Request"}
      submitVariant="default">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">Request Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter request name"
            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">Request URL</label>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://api.example.com/users"
            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-zinc-400">HTTP Method</label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value as REST_METHODS)}
            className="w-full rounded-md border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-white outline-none focus:border-indigo-500">
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="PATCH">PATCH</option>
            <option value="DELETE">DELETE</option>
          </select>
        </div>
      </div>
    </Model>
  );
};

export default EditRequestComponent;
