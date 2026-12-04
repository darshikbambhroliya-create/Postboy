"use server";
import { prisma } from "@/lib/db";
import { ApiError } from "../../classes/ApiError";
import { ApiResponse } from "../../classes/ApiResponse";
import { handleError } from "../../classes/HandleError";

export async function CreateCollection(WorkspaceId: string, name: string) {
  try {
    if (!name.trim()) {
      throw ApiError.badRequest("Collection name is required");
    }
    const collection = await prisma.collection.create({
      data: {
        name: name,
        workspace: {
          connect: {
            id: WorkspaceId,
          },
        },
      },
    });
    return ApiResponse.created(collection, "Collection created successfully");
  } catch (error) {
    return handleError(error, "Failed to initialize collection");
  }
}

export async function GetCollection(WorkspaceId: string) {
  try {
    const CollectionName = await prisma.collection.findMany({
      where: {
        workspaceId: WorkspaceId,
      },
    });
    if (CollectionName.length === 0) {
      throw ApiError.notFound("Collection Not Found");
    }
    return ApiResponse.find(CollectionName, "Collection Founded");
  } catch (error) {
    return handleError(error, "Collection Not Found");
  }
}

export async function DeleteCollection(CollectionId: string) {
  try {
    const existingCollection = await prisma.collection.findUnique({
      where: {
        id: CollectionId,
      },
    });

    if (!existingCollection) {
      return ApiError.notFound("Collection not found");
    }

    await prisma.collection.delete({
      where: {
        id: CollectionId,
      },
    });

    return ApiResponse.deleted("Collection deleted successfully");
  } catch (error) {
    return handleError(error, "Failed to delete collection");
  }
}
export async function EditCollection(CollectionId: string, name: string) {
  try {
    if (!name.trim()) {
      return ApiError.badRequest("Name is Required");
    }
    const collection = await prisma.collection.update({
      where: {
        id: CollectionId,
      },
      data: {
        name: name,
      },
    });
    return ApiResponse.updated(collection, "Collection Name Updated");
  } catch (error) {
    return handleError(error, "Collection name not update");
  }
}
