"use client";

import Model from "@/components/ui/model";
import { useDeleteCollection } from "../hooks/collection";
import { toast } from "sonner";

interface Props {
  isModelOpen: boolean;
  SetIsModelOpen: (open: boolean) => void;
  collectionId: string;
  workspaceId: string;
}

const DeleteCollectionModel = ({
  isModelOpen,
  SetIsModelOpen,
  collectionId,
  workspaceId,
}: Props) => {
  const { mutateAsync, isPending } = useDeleteCollection(
    collectionId,
    workspaceId
  );

  async function handleSubmit() {
    try {
      const response = await mutateAsync();

      if (response.success) {
        toast.success(response.message || "Collection deleted successfully");
        SetIsModelOpen(false);
      } else {
        toast.error(response.message || "Failed to delete collection");
      }
    } catch (error) {
      console.error("Delete collection error:", error);
      toast.error("Something went wrong");
    }
  }

  return (
    <Model
      title="Delete Collection"
      description="Are you sure you want to delete this collection?"
      isOpen={isModelOpen}
      onClose={() => SetIsModelOpen(false)}
      onSubmit={handleSubmit}
      submitText={isPending ? "Deleting..." : "Delete Collection"}
      submitVariant="destructive">
      <p className="text-sm text-zinc-500">
        Once deleted, all requests and data in this collection will be
        permanently removed. This action cannot be undone.
      </p>
    </Model>
  );
};

export default DeleteCollectionModel;
