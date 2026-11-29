import React, { Suspense } from "react";
import HeaderBar from "../features/layout/components/HeaderBar";
import currentUser from "../features/authentication/actions";
import { initializeWorkspace } from "../features/workspace/action";
import Loading from "./loading";

async function HeaderWrapper() {
  const user = await currentUser();

  //@ts-ignore
  return <HeaderBar userData={user} />;
}

async function WorkspaceInitializer() {
  const workspace = await initializeWorkspace();

  if (!workspace.success) {
    console.error("Workspace initialization failed:");
  }

  return null;
}

const WorkSpaceLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-zinc-950">
      {/* Header */}
      <div className="w-full shrink-0">
        <Suspense fallback={<Loading />}>
          <HeaderWrapper />
        </Suspense>
      </div>

      {/* Workspace Initialization */}
      <Suspense fallback={null}>
        <WorkspaceInitializer />
      </Suspense>

      {/* Main Workspace */}
      <main className="flex min-h-0 flex-1 overflow-hidden">
        <div className="flex h-full min-h-0 w-full">
          {/* Left Navigation */}

          <div className="min-h-0 min-w-0 flex-1 overflow-hidden bg-zinc-950">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default WorkSpaceLayout;
