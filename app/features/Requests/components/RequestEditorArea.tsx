"use client";

import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { RequestTab } from "../store/RequestStore";
import KeyValueFormEditor from "./KeyValueForm";
import { toast } from "sonner";
import BodyEditor from "./BodyEditor";

interface Props {
  tab: RequestTab;
  updateTab: (id: string, data: Partial<RequestTab>) => void;
}

const RequestEditorArea = ({ tab, updateTab }: Props) => {

  const normalizeKeyValueData = (data: unknown) => {
    let parsed = data;
  
    for (let i = 0; i < 5 && typeof parsed === "string"; i++) {
      try {
        parsed = JSON.parse(parsed);
      } catch {
        break;
      }
    }
  
    return Array.isArray(parsed) ? parsed : [];
  };
  const getHeadersData = () => {
    const parsed = normalizeKeyValueData(tab.headers);

    return parsed.length > 0 ? parsed : [{ key: "", value: "", enabled: true }];
  };

  const getParametersData = () => {
    const parsed = normalizeKeyValueData(tab.parameters);

    return parsed.length > 0 ? parsed : [{ key: "", value: "", enabled: true }];
  };

  const getBodyData = () => ({
    contentType: "application/json" as const,
    body: tab.body || "",
  });

  const handleHeadersChange = (
    data: { key: string; value: string; enabled?: boolean }[]
  ) => {
    const filteredHeaders = data.filter(
      (item) => item.enabled !== false && (item.key.trim() || item.value.trim())
    );
    console.log("Headers being saved:", filteredHeaders);
    updateTab(tab.id, {
      headers: JSON.stringify(filteredHeaders),
    });
  };

  const handleParametersChange = (
    data: { key: string; value: string; enabled?: boolean }[]
  ) => {
    const filteredParams = data.filter(
      (item) => item.enabled !== false && (item.key.trim() || item.value.trim())
    );

    console.log("Parameters being saved:", filteredParams);

    updateTab(tab.id, {
      parameters: JSON.stringify(filteredParams),
    });
  };

  const handleBodyChange = (data: { contentType: string; body?: string }) => {
    updateTab(tab.id, {
      body: data.body || "",
    });
  };

  return (
    <Tabs
      key={tab.id}
      defaultValue="parameters"
      className="w-full rounded-md bg-zinc-900 px-4 py-4">
      <TabsList className="rounded-t-md bg-zinc-800">
        <TabsTrigger value="parameters" className="flex-1">
          Parameters
        </TabsTrigger>

        <TabsTrigger value="headers" className="flex-1">
          Headers
        </TabsTrigger>

        <TabsTrigger value="body" className="flex-1">
          Body
        </TabsTrigger>
      </TabsList>

      <TabsContent value="parameters">
        <KeyValueFormEditor
          key={`${tab.id}-parameters`}
          initialData={getParametersData()}
          onSubmit={handleParametersChange}
          placeholder={{
            key: "Parameter Name",
            value: "Parameter Value",
            description: "URL Parameter",
          }}
        />
      </TabsContent>

      <TabsContent value="headers">
        <KeyValueFormEditor
          key={`${tab.id}-headers`}
          initialData={getHeadersData()}
          onSubmit={handleHeadersChange}
          placeholder={{
            key: "Header Name",
            value: "Header Value",
            description: "HTTP Header",
          }}
        />
      </TabsContent>

      <TabsContent value="body">
        <BodyEditor
          key={`${tab.id}-body`}
          initialData={getBodyData()}
          onSubmit={handleBodyChange}
        />
      </TabsContent>
    </Tabs>
  );
};

export default RequestEditorArea;
