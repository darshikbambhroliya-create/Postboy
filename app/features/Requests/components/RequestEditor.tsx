"use client";

import { useRequestPlaygroundStore } from "../store/RequestStore";
import RequestBar from "./RequestBar";
import RequestEditorArea from "./RequestEditorArea";

export default function RequestEditor() {
  const { tabs, activeTabId, updateTab } = useRequestPlaygroundStore();

  const activeTab = tabs.find((t) => t.id === activeTabId);

  if (!activeTab) return null;

  return (
    <div className="flex h-full w-full flex-col items-center justify-start px-4 py-4">
      <RequestBar tab={activeTab} updateTab={updateTab} />

      <div className="mt-4 flex w-full flex-1 flex-col">
        <RequestEditorArea />
      </div>
    </div>
  );
}
