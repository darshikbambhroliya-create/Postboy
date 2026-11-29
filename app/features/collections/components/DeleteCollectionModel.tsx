"use client";

import Model from "@/components/ui/model";
import { useDeleteCollection } from "../hooks/collection";
import { handleError } from "../../classes/HandleError";
import { toast } from "sonner";

interface Props {
  isModelOpen: boolean;
  SetIsModelOpen: (open: boolean) => void;
  collectionId: string;
}

const DeleteCollectionModel = ({
  isModelOpen,
  SetIsModelOpen,
  collectionId,
}: Props) => {
  const { mutateAsync, isPending } = useDeleteCollection(collectionId);

  async function handleSubmit() {
    try {
      await mutateAsync();

      toast.success("Collection deleted successfully");
      SetIsModelOpen(false);
    } catch (error) {
      handleError(error, "Something went wrong");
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
