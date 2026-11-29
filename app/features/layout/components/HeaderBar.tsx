"use client";

import React from "react";
import { Unplug } from "lucide-react";
import UserButton from "../../authentication/components/User-Button";
import { UserProps } from "../types";
import SearchBar from "./SearchBar";
import InviteMember from "./invite-member";
import WorkSpace from "./workspace";

interface props {
  userData: UserProps;
}

const HeaderBar = ({ userData }: props) => {
  return (
    <header className="grid h-14 w-full shrink-0 grid-cols-5 grid-rows-1 gap-2 overflow-hidden border-b border-zinc-800 bg-[#090d16] px-2">
      <div className="col-span-2 ml-4 flex items-center justify-between space-x-2 hover:cursor-pointer hover:opacity-80">
        <Unplug size={28} className="text-indigo-400" />
      </div>

      <div className="col-span-1 flex min-w-0 items-center justify-between space-x-2">
        <div
          className="border-animation relative flex flex-1 items-center justify-center self-stretch overflow-hidden rounded p-[1px]"
          aria-hidden="true">
          <SearchBar />
        </div>
      </div>

      <div className="col-span-2 flex items-center justify-end space-x-2 hover:cursor-pointer hover:opacity-80">
        <InviteMember />
        <WorkSpace />
        <UserButton user={userData} size="sm" />
      </div>
    </header>
  );
};

export default HeaderBar;
