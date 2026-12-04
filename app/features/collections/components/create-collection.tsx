"use client";
import { Input } from "@/components/ui/input";
import Model from "@/components/ui/model";
import React, { useState } from "react";
import { useCreateCollection } from "../hooks/collection";
import { ApiError } from "../../classes/ApiError";
import { toast } from "sonner";
import { handleError } from "../../classes/HandleError";

interface Props {
  WorkspaceId: string;
  isModelOpen: boolean;
  SetIsModelOpen: (open: boolean) => void;
}

const CreateCollection = ({
  WorkspaceId,
  isModelOpen,
  SetIsModelOpen,
}: Props) => {
  const [name, setName] = useState("");
  const { mutateAsync, isPending } = useCreateCollection(WorkspaceId, name);
  async function handleSubmit() {
    if (!name.trim()) {
      return ApiError.badRequest("Name is required");
    }
    try {
      await mutateAsync();
      toast.success("collection created");
      setName("");
      SetIsModelOpen(false);
    } catch (error) {
      return handleError(error, "something went wrong");
    }
  }
  return (
    <Model
      title="Add new Collection"
      description="create new collection"
      isOpen={isModelOpen}
      onClose={() => SetIsModelOpen(false)}
      onSubmit={handleSubmit}
      submitText={isPending ? "creating..." : "Created collection"}
      submitVariant="default">
      <div>
        <Input
          placeholder="enter collection name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
    </Model>
  );
};

export default CreateCollection;
