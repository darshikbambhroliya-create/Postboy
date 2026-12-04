"use server";

import { prisma } from "@/lib/db";
import { REST_METHODS } from "@/lib/generated/prisma/enums";
import { ApiResponse } from "../../classes/ApiResponse";
import { handleError } from "../../classes/HandleError";

export type Requests = {
  name: string;
  methods: REST_METHODS;
  url: string;
  body?: string;
  headers?: string;
  params?: string;
};

export async function AddRequestToCollection(
  collectionId: string,
  value: Requests
) {
  try {
    const req = await prisma.requests.create({
      data: {
        collectionId,
        name: value.name,
        methods: value.methods,
        headers: value.headers,
        url: value.url,
        body: value.body,
        params: value.params,
      },
    });

    return ApiResponse.success(req, "Request added to collection");
  } catch (error) {
    return handleError(error, "Failed to insert request");
  }
}

export async function SaveRequestToCollection(id: string, value: Requests) {
  try {
    const req = await prisma.requests.update({
      where: {
        id,
      },
      data: {
        name: value.name,
        methods: value.methods,
        headers: value.headers,
        url: value.url,
        body: value.body,
        params: value.params,
      },
    });

    return ApiResponse.success(req, "Request updated successfully");
  } catch (error) {
    return handleError(error, "Failed to update request");
  }
}

export async function GetAllReqFromCollection(id: string) {
  try {
    const req = await prisma.requests.findMany({
      where: {
        collectionId: id,
      },
    });

    return ApiResponse.success(req, "Requests fetched successfully");
  } catch (error) {
    return handleError(error, "Failed to fetch requests");
  }
}

export async function EditRequest(id: string, value: Requests) {
  try {
    const req = await prisma.requests.update({
      where: {
        id: id,
      },
      data: {
        ...value,
      },
    });
    return ApiResponse.success(req, "Requests updated successfully");
  } catch (error) {
    return handleError(error, "Failed to fetch requests");
  }
}

export async function DeleteRequest(id: string) {
  try {
    await prisma.requests.delete({
      where: {
        id,
      },
    });

    return ApiResponse.deleted("Request deleted successfully");
  } catch (error) {
    return handleError(error, "Failed to delete request");
  }
}
