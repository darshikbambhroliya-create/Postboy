"use client";

import { useState } from "react";
import { useSaveRequest } from "../hooks/useRequest";
import { useRequestPlaygroundStore } from "../store/RequestStore";
import { REST_METHODS } from "@/lib/generated/prisma/enums";
import { useHotkeys } from "react-hotkeys-hook";
import { toast } from "sonner";
import { Unplug } from "lucide-react";
import TabbedSideBar from "../../collections/components/TabbedSideBar";
import RequestEditor from "./RequestEditor";
import SaveRequestToCollectionModal from "../../collections/components/create-request-model";
import TabBar from "./TabBar";

export default function PlaygroundPage() {
  const { tabs, activeTabId, addTab } = useRequestPlaygroundStore();

  const activeTab = tabs.find((t) => t.id === activeTabId);
  const { mutateAsync, isPending } = useSaveRequest(
    activeTab?.collectionId,
    activeTab?.requestId
  );
  const [showSaveModal, setShowSaveModal] = useState(false);

  const getCurrentRequestData = () => {
    if (!activeTab) {
      return {
        name: "Untitled Request",
        method: REST_METHODS.GET as REST_METHODS,
        url: "https://echo.hoppscotch.io",
      };
    }

    return {
      name: activeTab.title || "Untitled Request",
      method: (activeTab.methods as REST_METHODS) || REST_METHODS.GET,
      url: activeTab.url || "https://echo.hoppscotch.io",
    };
  };

  useHotkeys(
    "ctrl+s, meta+s",
    async (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (!activeTab) {
        toast.error("No active request to save");
        return;
      }

      if (activeTab.collectionId && activeTab.requestId) {
        try {
          const response = await mutateAsync({
            url: activeTab.url || "https://echo.hoppscotch.io",
            methods: activeTab.methods as REST_METHODS,
            name: activeTab.title || "Untitled Request",
            body: activeTab.body,
            headers: activeTab.headers,
            params: activeTab.parameters,
          });

          if (response.success) {
            toast.success("Request updated");
          } else {
            toast.error(response.message || "Failed to update request");
          }
        } catch (error) {
          console.error("Failed to update request:", error);
          toast.error("Failed to update request");
        }
      } else {
        setShowSaveModal(true);
      }
    },
    {
      preventDefault: true,
      enableOnFormTags: true,
    },
    [activeTab, mutateAsync]
  );

  useHotkeys(
    "ctrl+g, meta+shift+n",
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      addTab();
      toast.success("New request created");
    },
    {
      preventDefault: true,
      enableOnFormTags: true,
    },
    []
  );

  if (!activeTab) {
    return (
      <div className="flex space-y-4 flex-col h-full items-center justify-center">
        <div className="flex flex-col justify-center items-center h-40 w-40 border rounded-full bg-zinc-900">
          <Unplug size={80} className="text-indigo-400" />
        </div>

        <div className="bg-zinc-900 p-4 rounded-lg space-y-2">
          <div className="flex justify-between items-center gap-8">
            <kbd className="px-2 py-1 bg-zinc-800 text-indigo-400 text-sm rounded border">
              Ctrl+Shift+N
            </kbd>
            <span className="text-zinc-400 font-semibold">New Request</span>
          </div>
          <div className="flex justify-between items-center gap-8">
            <kbd className="px-2 py-1 bg-zinc-800 text-indigo-400 text-sm rounded border">
              Ctrl+S
            </kbd>
            <span className="text-zinc-400 font-semibold">Save Request</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <TabBar />
      <div className="flex-1 overflow-auto">
        <RequestEditor />
      </div>
      {/* Save Request Modal */}
      <SaveRequestToCollectionModal
        isModelOpen={showSaveModal}
        SetIsModelOpen={setShowSaveModal}
        requestData={getCurrentRequestData()}
        initialName={getCurrentRequestData().name}
      />
    </div>
  );
}
