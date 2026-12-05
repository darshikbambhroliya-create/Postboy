"use client";

import React from "react";
import { RequestTab } from "../store/RequestStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Send } from "lucide-react";

interface Props {
  tab: RequestTab;
  updateTab: (id: string, data: Partial<RequestTab>) => void;
}

const RequestBar = ({ tab, updateTab }: Props) => {
  const requestColorMap: Record<string, string> = {
    GET: "text-emerald-400",
    POST: "text-blue-400",
    PUT: "text-amber-400",
    PATCH: "text-purple-400",
    DELETE: "text-red-400",
  };

  return (
    <div className="flex w-full items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-2 shadow-sm">
      {/* HTTP Method */}
      <Select
        value={tab.methods}
        //@ts-ignore
        onValueChange={(value) => updateTab(tab.id, { method: value })}>
        <SelectTrigger
          className={`h-10 w-[110px] border-0 bg-zinc-900 font-bold shadow-none focus:ring-1 focus:ring-indigo-500 ${
            requestColorMap[tab.methods] || "text-zinc-300"
          }`}>
          <SelectValue placeholder="Method" />
        </SelectTrigger>

        <SelectContent className="border-zinc-800 bg-zinc-950">
          <SelectGroup>
            <SelectItem value="GET" className="text-emerald-400">
              GET
            </SelectItem>
            <SelectItem value="POST" className="text-blue-400">
              POST
            </SelectItem>
            <SelectItem value="PUT" className="text-amber-400">
              PUT
            </SelectItem>
            <SelectItem value="PATCH" className="text-purple-400">
              PATCH
            </SelectItem>
            <SelectItem value="DELETE" className="text-red-400">
              DELETE
            </SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>

      {/* URL Input */}
      <div className="flex h-10 flex-1 items-center rounded-lg border border-zinc-800 bg-zinc-900 px-3 transition focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500">
        <Input
          value={tab.url || ""}
          onChange={(e) => updateTab(tab.id, { url: e.target.value })}
          placeholder="Enter request URL (https://api.example.com)"
          className="h-full border-0 bg-transparent px-0 text-sm text-zinc-100 shadow-none placeholder:text-zinc-500 focus-visible:ring-0"
        />
      </div>

      {/* Send Button */}
      <Button
        type="button"
        className="h-10 gap-2 rounded-lg bg-indigo-600 px-6 font-semibold text-white shadow-sm transition hover:bg-indigo-500 active:scale-[0.98]">
        <Send size={16} />
        Send
      </Button>
    </div>
  );
};

export default RequestBar;
