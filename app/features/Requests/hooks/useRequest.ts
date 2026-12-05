import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AddRequestToCollection,
  DeleteRequest,
  EditRequest,
  GetAllReqFromCollection,
  SaveRequestToCollection,
  type Requests,
} from "../action/RequestAction";
import { useRequestPlaygroundStore } from "../store/RequestStore";

export function useAddRequestToCollection(collectionId: string) {
  const { updateTabFromSavedRequest, activeTabId } =
    useRequestPlaygroundStore();

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (value: Requests) =>
      AddRequestToCollection(collectionId, value),

    onSuccess: (response, variables) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["requests", collectionId],
        });

        // Update active tab after successful creation
        if (activeTabId && response.data) {
          updateTabFromSavedRequest(activeTabId, {
            ...variables,
            id: response.data.id,
            collectionId,
          });
        }
      }
    },
  });
}

export function useGetAllRequest(collectionId: string) {
  return useQuery({
    queryKey: ["requests", collectionId],
    queryFn: async () => GetAllReqFromCollection(collectionId),
  });
}

export function useSaveRequest(collectionId?: string, id?: string) {
  const { updateTabFromSavedRequest, activeTabId } =
    useRequestPlaygroundStore();

  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (value: Requests) => {
      if (!id) {
        throw new Error("Request ID is required to save changes");
      }

      return SaveRequestToCollection(id, value);
    },

    onSuccess: (response, variables) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["requests", collectionId],
        });

        if (activeTabId && response.data) {
          updateTabFromSavedRequest(activeTabId, {
            ...variables,
            id: response.data.id,
            collectionId,
          });
        }
      }
    },
  });
}

export function useEditRequest(collectionId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, value }: { id: string; value: Requests }) =>
      EditRequest(id, value),

    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["requests", collectionId],
        });
      }
    },
  });
}

export function useDeleteRequest(collectionId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (requestId: string) => DeleteRequest(requestId),

    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({
          queryKey: ["requests", collectionId],
        });
      }
    },
  });
}
