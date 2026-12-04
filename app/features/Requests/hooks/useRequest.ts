import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AddRequestToCollection,
  DeleteRequest,
  EditRequest,
  GetAllReqFromCollection,
  SaveRequestToCollection,
  type Requests,
} from "../action/RequestAction";

export function useAddRequestToCollection(collectionId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (value: Requests) =>
      AddRequestToCollection(collectionId, value),
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({ queryKey: ["requests", collectionId] });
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
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (value: Requests) => SaveRequestToCollection(id!, value),
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({ queryKey: ["requests", collectionId] });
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
        queryClient.invalidateQueries({ queryKey: ["requests", collectionId] });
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
        queryClient.invalidateQueries({ queryKey: ["requests", collectionId] });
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
        queryClient.invalidateQueries({ queryKey: ["requests", collectionId] });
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
        queryClient.invalidateQueries({ queryKey: ["requests", collectionId] });
      }
    },
  });
}
