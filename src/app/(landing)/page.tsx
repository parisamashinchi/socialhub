import { getPosts } from "@/action/post.action";
import { getUserID } from "@/action/user.action";
import CreatePost from "@/components/CreatePost";
import { currentUser } from "@clerk/nextjs/server";
import Post from "@/components/Post";

const HomePage = async () => {
  const user = await currentUser();
  const userId = await getUserID();
  const posts = await getPosts(); 
  return (
    <div>
      {user ? <CreatePost /> : null}
      <div className="mt-6">
        {posts.map((post) => (
          <Post key={post.id} post={post} userId={userId} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
