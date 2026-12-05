import { nanoid } from "nanoid";
import { create } from "zustand";

export type RequestTab = {
  id: string;
  title: string;
  methods: string;
  url: string;
  body?: string;
  headers?: string;
  parameters?: string;
  unsavedChanges?: boolean;
  requestId?: string;
  collectionId?: string;
  workspaceId?: string;
};

interface SavedRequest {
  id: string;
  name: string;
  methods: string;
  url: string;
  body?: string;
  headers?: string;
  parameters?: string;
  params?: any;
  collectionId?: string;
  workspaceId?: string;
}
type PlaygroundState = {
  tabs: RequestTab[];
  activeTabId: string | null;
  addTab: () => void;
  closeTab: (id: string) => void;
  setActiveTab: (id: string) => void;
  updateTab: (id: string, data: Partial<RequestTab>) => void;
  markUnsaved: (id: string, value: boolean) => void;
  openRequestTab: (req: SavedRequest) => void;
  updateTabFromSavedRequest: (
    tabId: string,
    savedRequest: SavedRequest
  ) => void;
};

export const useRequestPlaygroundStore = create<PlaygroundState>()(
  (set, get) => ({
    tabs: [],
    activeTabId: null,

    addTab: () =>
      set((state) => {
        const newTab: RequestTab = {
          id: nanoid(),
          title: "New Request",
          methods: "GET",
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

    closeTab: (id) =>
      set((state) => {
        const newTabs = state.tabs.filter((tab) => tab.id !== id);

        return {
          tabs: newTabs,
          activeTabId:
            state.activeTabId === id
              ? newTabs[0]?.id ?? null
              : state.activeTabId,
        };
      }),

    setActiveTab: (id) => set({ activeTabId: id }),

    updateTab: (id, data) =>
      set((state) => ({
        tabs: state.tabs.map((tab) =>
          tab.id === id ? { ...tab, ...data, unsavedChanges: true } : tab
        ),
      })),

    markUnsaved: (id, value) =>
      set((state) => ({
        tabs: state.tabs.map((tab) =>
          tab.id === id ? { ...tab, unsavedChanges: value } : tab
        ),
      })),

    openRequestTab: (req) => {
      const existingTab = get().tabs.find((tab) => tab.requestId === req.id);

      if (existingTab) {
        set({ activeTabId: existingTab.id });
        return;
      }

      const newTab: RequestTab = {
        id: nanoid(),
        requestId: req.id,
        title: req.name,
        methods: req.methods,
        url: req.url,
        body: req.body ?? "",
        headers: req.headers ?? "",
        parameters: req.params ? JSON.stringify(req.params) : "",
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
      set((state) => ({
        tabs: state.tabs.map((tab) =>
          tab.id === tabId
            ? {
                ...tab,
                requestId: savedRequest.id,
                title: savedRequest.name,
                method: savedRequest.methods,
                url: savedRequest.url,
                body: savedRequest.body ?? "",
                headers: savedRequest.headers ?? "",
                parameters: savedRequest.params
                  ? JSON.stringify(savedRequest.params)
                  : "",
                collectionId:
                  savedRequest.collectionId ?? tab.collectionId,
                workspaceId:
                  savedRequest.workspaceId ?? tab.workspaceId,
                unsavedChanges: false,
              }
            : tab
        ),
      })),
  })
);
