"use client"

import { useUserStore } from "@/store/store";

function SearchBar() {
    const {usersList} = useUserStore();
  return (
    <div>
      <input
        type="text"
        placeholder="Search by Name or Email"
        className="p-2 border border-gray-300 shadow-gray-300 focus:not-disabled: rounded-lg outline-none"
      />
    </div>
  );
}

export default SearchBar;
