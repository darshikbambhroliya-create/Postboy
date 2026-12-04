"use client";

import React, { useState } from "react";
import { useRequestPlaygroundStore } from "../store/RequestStore";

const TabBar = () => {
  const { tabs, activeTabId, setActiveTab, addTab, closeTab, updateTab } =
    useRequestPlaygroundStore();

  const [renameModal, setRenameModal] = useState(false);
  const [selectedTabId, setSelectedTabId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");

  const requestColorMap: Record<string, string> = {
    GET: "text-green-500",
    POST: "text-blue-500",
    PUT: "text-yellow-500",
    PATCH: "text-purple-500",
    DELETE: "text-red-500",
  };

  // Open rename modal
  const handleRename = (tabId: string, currentTitle: string) => {
    setSelectedTabId(tabId);
    setRenameValue(currentTitle);
    setRenameModal(true);
  };

  // Save renamed tab
  const handleSaveRename = () => {
    if (!selectedTabId || !renameValue.trim()) return;

    updateTab(selectedTabId, {
      title: renameValue.trim(),
    });

    setRenameModal(false);
    setSelectedTabId(null);
    setRenameValue("");
  };

  // Close rename modal
  const handleCloseModal = () => {
    setRenameModal(false);
    setSelectedTabId(null);
    setRenameValue("");
  };

  return (
    <>
      <div className="flex items-center gap-1 overflow-x-auto border-b border-white/10 bg-[#111827] px-2">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            onDoubleClick={() => handleRename(tab.id, tab.title)}
            className={`group flex min-w-35 max-w-55] cursor-pointer items-center gap-2 border-b-2 px-3 py-3 text-sm transition ${
              activeTabId === tab.id
                ? "border-blue-500 bg-white/5 text-white"
                : "border-transparent text-gray-400 hover:bg-white/5 hover:text-white"
            }`}>
            <span
              className={`shrink-0 text-xs font-bold ${
                requestColorMap[tab.method] || "text-gray-400"
              }`}>
              {tab.method}
            </span>

            <span className="min-w-0 flex-1 truncate">
              {tab.title}
              {tab.unsavedChanges && (
                <span className="ml-1 text-red-500">●</span>
              )}
            </span>

            {/* <button
              onClick={(e) => {
                e.stopPropagation();
                handleRename(tab.id, tab.title);
              }}
              className="hidden text-gray-400 hover:text-white group-hover:block"
              title="Rename tab">
              ✎
            </button> */}

            <button
              onClick={(e) => {
                e.stopPropagation();
                closeTab(tab.id);
              }}
              className="hidden rounded px-1 text-gray-400 hover:bg-white/10 hover:text-white group-hover:block"
              title="Close tab">
              ×
            </button>
          </div>
        ))}

        <button
          onClick={addTab}
          className="rounded px-3 py-2 text-lg text-gray-400 transition hover:bg-white/10 hover:text-white"
          title="New request">
          +
        </button>
      </div>

      {renameModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="w-full max-w-sm rounded-lg border border-white/10 bg-[#1f2937] p-5 shadow-xl">
            <h2 className="mb-4 text-lg font-semibold text-white">
              Rename Request
            </h2>

            <input
              autoFocus
              value={renameValue}
              onChange={(e) => setRenameValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSaveRename();
                if (e.key === "Escape") handleCloseModal();
              }}
              placeholder="Enter request name"
              className="w-full rounded-md border border-white/10 bg-[#111827] px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
            />

            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={handleCloseModal}
                className="rounded-md px-4 py-2 text-sm text-gray-300 hover:bg-white/10">
                Cancel
              </button>

              <button
                onClick={handleSaveRename}
                disabled={!renameValue.trim()}
                className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50">
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TabBar;
