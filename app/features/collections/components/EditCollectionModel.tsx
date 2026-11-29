"use client";

import { Input } from "@/components/ui/input";
import Model from "@/components/ui/model";
import React, { useEffect, useState } from "react";
import { useUpdateCollection } from "../hooks/collection";
import { ApiError } from "../../classes/ApiError";
import { handleError } from "../../classes/HandleError";
import { toast } from "sonner";

interface Props {
  isModelOpen: boolean;
  SetIsModelOpen: (open: boolean) => void;
  collectionId: string;
  initialName: string;
}

const EditCollectionModel = ({
  isModelOpen,
  SetIsModelOpen,
  collectionId,
  initialName,
}: Props) => {
  const [name, setName] = useState(initialName);

  const { mutateAsync, isPending } = useUpdateCollection(collectionId, name);

  useEffect(() => {
    if (isModelOpen) {
      setName(initialName);
    }
  }, [isModelOpen, initialName]);

  async function handleSubmit() {
    if (!name.trim()) {
      toast.error("Collection name is required");
      return;
    }

    try {
      await mutateAsync();

      toast.success("Collection updated successfully");
      SetIsModelOpen(false);
    } catch (error) {
      handleError(error, "Something went wrong");
    }
  }

  return (
    <Model
      title="Edit Collection"
      description="Update your collection name"
      isOpen={isModelOpen}
      onClose={() => SetIsModelOpen(false)}
      onSubmit={handleSubmit}
      submitText={isPending ? "Updating..." : "Update Collection"}
      submitVariant="default">
      <Input
        placeholder="Enter collection name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={isPending}
      />
    </Model>
  );
};

export default EditCollectionModel;
