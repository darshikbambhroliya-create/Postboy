import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AddRequestToCollection,
  GetAllReqFromCollection,
  SaveRequestToCollection,
  type Requests,
} from "../action/RequestAction";

export function useAddRequestToCollection(
  collectionId: string,
  value: Requests
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => AddRequestToCollection(collectionId, value),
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

export function useSaveRequest(
  collectionId: string,
  id: string,
  value: Requests
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => SaveRequestToCollection(id, value),
    onSuccess: (response) => {
      if (response.success) {
        queryClient.invalidateQueries({ queryKey: ["requests", collectionId] });
      }
    },
  });
}
