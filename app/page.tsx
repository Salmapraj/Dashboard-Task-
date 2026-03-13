import UserList from "@/src/components/UserList";

export default async function Home() {
  const userRes = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await userRes.json();
  return (
    <div className=" min-h-screen px-6 py-10 mx-auto  font-sans ">
      <div className="">
        <UserList users={users} />
      </div>
    </div>
  );
}
