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
    queryFn: async () => {
      return await GetCollection(workspaceId);
    },
    enabled: Boolean(workspaceId),
    staleTime: 30 * 1000,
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

export function useUpdateCollection(
  collectionId: string,
  name: string,
  workspaceId: string
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => EditCollection(collectionId, name),
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["collection", workspaceId],
        });
      }
    },
  });
}

export function useDeleteCollection(collectionId: string, workspaceId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => DeleteCollection(collectionId),

    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["collection", workspaceId],
        });
      }
    },
  });
}
