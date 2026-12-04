"use client";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";

import { Loader } from "lucide-react";
import { useWorkspaceStore } from "../features/layout/store";
import { useGetWorkspace } from "../features/workspace/hooks/workspace";
import TabbedSideBar from "../features/collections/components/TabbedSideBar";
import RequestPlayground from "../features/Requests/components/RequestPlayground";

const Page = () => {
  const { selectedWorkspace } = useWorkspaceStore();

  const { data: currentWorkspace, isLoading } = useGetWorkspace(
    selectedWorkspace?.id!
  );

  if (isLoading) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <Loader className="size-6 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (!currentWorkspace?.success || !currentWorkspace.data) {
    return <div>Workspace not found</div>;
  }

  return (
    <ResizablePanelGroup
      orientation="horizontal"
      className="h-full min-h-0 w-full">
      <ResizablePanel defaultSize="60%" minSize="30%" maxSize="75%">
        <div className="h-full w-full overflow-hidden bg-[#0b1120]">
          <RequestPlayground />
        </div>
      </ResizablePanel>

      <ResizableHandle withHandle />

      {/* Collections Sidebar */}
      <ResizablePanel defaultSize="40%" minSize="25%" maxSize="70%">
        <TabbedSideBar currentWorkspace={currentWorkspace.data} />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};

export default Page;
