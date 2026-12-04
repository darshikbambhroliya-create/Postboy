import { nanoid } from "nanoid";
import { create } from "zustand";

export type RequestTab = {
  id: string;
  title: string;
  method: string;
  url: string;
  body?: string;
  headers?: string;
  parameters?: string;
  unsavedChanges?: boolean;
  requestId?: string; // 👈 link to DB request
  collectionId?: string;
  workspaceId?: string;
};

interface SavedRequest {
  id: string;
  name: string;
  method: string;
  url: string;
  body?: string;
  headers?: string;
  parameters?: string;
}
type PlaygroundState = {
  tabs: RequestTab[];
  activeTabId: string | null;
  addTab: () => void;
  closeTab: (id: string) => void;
  setActiveTab: (id: string) => void;
  updateTab: (id: string, data: Partial<RequestTab>) => void;
  markUnsaved: (id: string, value: boolean) => void;
  openRequestTab: (req: any) => void; // 👈 new
  updateTabFromSavedRequest: (
    tabId: string,
    savedRequest: SavedRequest
  ) => void;
  //   responseViewerData:ResponseData | null;
  //   setResponseViewerData: (data:ResponseData) => void
};
//@ts-ignore
export const useRequestPlaygroundStore = create<PlaygroundState>(
  (set, get) => ({
    tabs: [],
    activeTabId: null,

    addTab: () =>
      set((state) => {
        const newTab: RequestTab = {
          id: nanoid(),
          title: "New Request",
          method: "GET",
          url: "",
          body: "",
          headers: "",
          parameters: "",
          unsavedChanges: true,
        };

        return {
          tabs: [...state.tabs, newTab],
          activeTabId: newTab.id,
        };
      }),

    closeTab: (id: string) =>
      set((state) => {
        const newTabs = state.tabs.filter((tab) => tab.id !== id);
        const activeTabId =
          state.activeTabId === id && newTabs.length > 0
            ? newTabs[0].id ?? null
            : state.activeTabId;
        return { tabs: newTabs, activeTabId };
      }),

    setActiveTab: (id: string) => set({ activeTabId: id }),

    updateTab: (id, data) =>
      set((state) => {
        const newTabs = state.tabs.map((tab) =>
          tab.id === id ? { ...tab, ...data, unsavedChanges: true } : tab
        );
        return { tabs: newTabs };
      }),

    markUnsaved: (id, value) =>
      set((state) => {
        const newTabs = state.tabs.map((tab) =>
          tab.id === id ? { ...tab, unsavedChanges: value } : tab
        );
        return { tabs: newTabs };
      }),
    openRequestTab: (req) => {
      const existingTab = get().tabs.find((tab) => tab.requestId === req.id);

      if (existingTab) {
        set({ activeTabId: existingTab.id });
        return;
      }

      const newTab = {
        id: nanoid(),
        requestId: req.id,
        title: req.name,
        method: req.methods,
        url: req.url,
        collectionId: req.collectionId,
        workspaceId: req.workspaceId,
        unsavedChanges: false,
      };

      set((state) => ({
        tabs: [...state.tabs, newTab],
        activeTabId: newTab.id,
      }));
    },
    updateTabFromSavedRequest: (tabId, savedRequest) =>
      set((state) => {
        const newTabs = state.tabs.map((tab) =>
          tab.id === tabId
            ? {
                ...tab,
                title: savedRequest.name,
                method: savedRequest.method,
                url: savedRequest.url,
                body: savedRequest.body,
                headers: savedRequest.headers,
                parameters: savedRequest.parameters,
                unsavedChanges: false,
              }
            : tab
        );
        return { tabs: newTabs };
      }),
  })
);
