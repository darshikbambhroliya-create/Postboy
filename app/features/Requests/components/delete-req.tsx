"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Model from "@/components/ui/model";
import { useDeleteRequest } from "../hooks/useRequest";
import { toast } from "sonner";
interface Props {
  isModelOpen: boolean;
  SetIsModelOpen: (value: boolean) => void;
  collectionId: string;
  requestId: string;
}
const DeleteRequestComponent = ({
  isModelOpen,
  SetIsModelOpen,
  collectionId,
  requestId,
}: Props) => {
  const { mutateAsync, isPending } = useDeleteRequest(collectionId);
  async function handleDelete() {
    try {
      const response = await mutateAsync(requestId);

      if (response.success) {
        toast.success("Request deleted successfully");
        SetIsModelOpen(false);
      } else {
        toast.error(response.message || "Failed to delete request");
      }
    } catch (error) {
      toast.error("Something went wrong");
      console.error(error);
    }
  }
  return (
    <Model
      title="Delete Collection"
      description="Are you sure you want to delete this collection? This action cannot be undone."
      isOpen={isModelOpen}
      onClose={() => SetIsModelOpen(false)}
      onSubmit={handleDelete}
      submitText={isPending ? "Deleting..." : "Delete Collection"}
      submitVariant="destructive">
      <p className="text-sm text-zinc-400">
        All requests inside this collection may also be affected, depending on
        your database relation's onDelete behavior.
      </p>
    </Model>
  );
};

export default DeleteRequestComponent;
