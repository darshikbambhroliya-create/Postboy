"use client";

import { AirplayIcon } from "lucide-react";
import React from "react";

const RequestEditorArea = () => {
  return (
    <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-zinc-950/50 p-8">
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900">
        <AirplayIcon className="text-white" />
      </div>

      <h2 className="text-sm font-semibold text-zinc-300">
        Ready to send your request?
      </h2>

      <p className="mt-1 text-center text-xs text-zinc-500">
        Enter an API URL above and click Send to see the response here.
      </p>
    </div>
  );
};

export default RequestEditorArea;
