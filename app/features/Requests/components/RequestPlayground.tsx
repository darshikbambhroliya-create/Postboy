"use client";

import React, { useState } from "react";
import { useRequestPlaygroundStore } from "../store/RequestStore";
import { useSaveRequest } from "../hooks/useRequest";
import { Unplug } from "lucide-react";
import TabBar from "./TabBar";
import RequestEditor from "./RequestEditor";
import { useHotkeys } from "react-hotkeys-hook";
import { toast } from "sonner";

const RequestPlayground = () => {
  const { tabs, activeTabId, addTab } = useRequestPlaygroundStore();

  const ActiveTab = tabs.find((tab) => tab.id === activeTabId);

  const { mutateAsync, isPending } = useSaveRequest(
    ActiveTab?.collectionId,
    ActiveTab?.requestId
  );

  const [showSaveModal, setShowModal] = useState(false);

  // Create new request shortcut
  useHotkeys(
    "ctrl+g,meta+shift+g",
    (e) => {
      e.preventDefault();
      e.stopPropagation();

      addTab();
      toast.success("New request tab created");
    },
    {
      preventDefault: true,
      enableOnFormTags: true,
    }
  );

  return (
    <div className="flex h-full flex-col">
      {/* Request Tabs */}
      <TabBar />

      {!ActiveTab ? (
        <div className="flex flex-1 flex-col items-center justify-center space-y-4">
          <div className="flex h-40 w-40 items-center justify-center rounded-full border bg-zinc-900">
            <Unplug size={80} className="text-indigo-400" />
          </div>

          <div className="space-y-2 rounded-lg bg-zinc-900 p-4">
            <div className="flex items-center justify-between gap-8">
              <kbd className="rounded border bg-zinc-800 px-2 py-1 text-sm text-indigo-400">
                Ctrl + G
              </kbd>
              <span className="font-semibold text-zinc-400">New Request</span>
            </div>

            <div className="flex items-center justify-between gap-8">
              <kbd className="rounded border bg-zinc-800 px-2 py-1 text-sm text-indigo-400">
                Ctrl + S
              </kbd>
              <span className="font-semibold text-zinc-400">Save Request</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-auto">
          <RequestEditor />
        </div>
      )}
    </div>
  );
};

export default RequestPlayground;
