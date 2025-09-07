import {
  getUserPosts,
  getUserProfile,
  getUserLikedPosts,
  isUserFollowing,
} from "@/action/profile.action";
import ClientPage from "./client-page";

export async function generateMetadata({
  params,
}: {
  params: { username: string };
}) {
  return {
    title: `${params.username}`,
    description: `${params.username} user profile page`,
  };
}
const ProfilePage = async ({ params }: { params: { username: string } }) => {
  const user = await getUserProfile(params.username);
  if (!user) return;
  const [posts, likedPosts, isFollowing] = await Promise.all([
    getUserPosts(user.id),
    getUserLikedPosts(user.id),
    isUserFollowing(user.id),
  ]);
  return (
    <div className="lg:col-span-6">
      <ClientPage posts={posts} likedPosts={likedPosts} user={user} isFollowing={isFollowing} />
    </div>
  );
};

export default ProfilePage;
