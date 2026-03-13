import { useUserStore } from "@/store/store";
import { Posts } from "@/types/Post";
import { notFound } from "next/navigation";

interface Param {
  params: Promise<{
    id: string;
  }>;
}

async function page({ params }: Param) {
  const { id } = await params;
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${id}`,
  );
  const posts = await res.json();
  if(posts.length === 0){ return notFound() }
  return (
    <div className="p-4">
      <h1 className="text-2xl text-gray-600 font-bold mb-4">Posts : </h1>
      
<form action="">
<input type="text"  />
<textarea name="" id="" cols={30} rows={10}></textarea>
<button type="submit" className="p-2 bg-green-300 rounded-xl">Add Post</button>
</form>

      <div className="grid grid-cols-3 gap-4">

      {posts.map((post: Posts) => (
        <div key={post.id} className="mb-3 bg-amber-100 p-4 rounded-md">
          <h2 className="font-bold text-lg text-blue-400">{post.title}</h2>
          <p className="text-gray-500">{post.body}</p>
        </div>
      ))}
      </div>
    </div>
  );
}

export default page;
