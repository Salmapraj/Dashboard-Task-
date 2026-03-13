"use client";

import { useUserStore } from "@/store/store";
import { Users } from "@/types/User";
import Link from "next/link";
import { useEffect } from "react";
import SearchBar from "./SearchBar";

function UserList({ users }: { users: Users[] }) {
  const { usersList, setUsers } = useUserStore();
  useEffect(() => {
    setUsers(users);
  }, [users, setUsers]);

  return (
    <div>
      <h1 className="text-2xl px-4 text-gray-600 font-bold mb-4">Users </h1>

      <SearchBar />
      {usersList.map((userr) => (
        <div
          key={userr.id}
          className=" rounded-md p-4 max-w-120  bg-blue-100 m-3"
        >
          <h2>Name: {userr.name}</h2>
          <p>Email: {userr.email}</p>
          <p>Company: {userr.company.name}</p>

          <Link href={`/users/${userr.id}`}>
            <button className="p-2 mt-2 bg-green-300 rounded-xl">
              View Posts
            </button>
          </Link>
        </div>
      ))}
    </div>
  );
}

export default UserList;
