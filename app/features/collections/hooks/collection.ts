import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  CreateCollection,
  DeleteCollection,
  EditCollection,
  GetCollection,
} from "../actions/CollectionIndex";


export function useCollections(workspaceId: string) {
  return useQuery({
    queryKey: ["collection", workspaceId],
    queryFn: () => GetCollection(workspaceId),
    enabled: Boolean(workspaceId),
  });
}

export function useCreateCollection(workspaceId: string, name: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => CreateCollection(workspaceId, name),

    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["collection", workspaceId],
        });
      }
    },
  });
}
export function useUpdateCollection(collectionId: string, name: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => EditCollection(collectionId, name),

    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["collection"],
        });
      }
    },
  });
}

// Delete Collection
export function useDeleteCollection(collectionId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => DeleteCollection(collectionId),

    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["collection"],
        });
      }
    },
  });
}
