"use client";
import { getUserProfile, getUserPosts } from "@/action/profile.action";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SignInButton, useUser } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { followUser} from "@/action/user.action"
import { useState } from "react";
import EditProfile from "./editProfile";
import TabsSection from "./tabs";
import toast from "react-hot-toast";
import {
  EditIcon,
  LinkIcon,
  MapPinIcon,
} from "lucide-react";

type User = Awaited<ReturnType<typeof getUserProfile>>;
type Posts = Awaited<ReturnType<typeof getUserPosts>>;

interface ClientProps {
  posts: Posts;
  likedPosts: Posts;
  isFollowing: boolean;
  user: NonNullable<User>;
}

const ClientPage = ({ posts, likedPosts, isFollowing:initialIsFollowing, user }: ClientProps) => {

  const { user: loggedUser } = useUser();
  const [showEdit, setShowEdit] = useState(false);
  const [isUpdatingFollow, setIsUpdatingFollow] = useState(false);
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing);


  const handleFollow = async () => {
    if (!loggedUser) return;
    try {
      setIsUpdatingFollow(true);
      await followUser(user.id);
      setIsFollowing(!isFollowing);
    } catch (error) {
      toast.error("Failed to update follow status");
    } finally {
      setIsUpdatingFollow(false);
    }
  };
  return (
    <div className="h-[200px] w-full rounded-xl bg-[url(/sidebar-bg.jpg)] bg-no-repeat bg-cover " >
      <Avatar className="w-24 h-24">
        <AvatarImage
          src={user.image ?? "/avatar.png"}
          className="size-[150px] rounded-full top-32 left-10 relative"
        />
      </Avatar>
      <Card className="bg-card rounded-t-none">
        <CardContent className="pt-6">
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 gap-6">
              <div className="w-full max-w-lg mx-auto">
                <h1 className="mt-4 text-2xl font-bold">
                  {user.name ?? user.username}
                </h1>
                {user.location && (
                  <div className="flex items-center text-muted-foreground">
                    <MapPinIcon className="size-4 mr-2" />
                    {user.location}
                  </div>
                )}
                {user.website && (
                  <div className="flex items-center text-muted-foreground">
                    <LinkIcon className="size-4 mr-2" />
                    <a
                      href={
                        user.website.startsWith("http")
                          ? user.website
                          : `https://${user.website}`
                      }
                      className="hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {user.website}
                    </a>
                  </div>
                )}
                <p className="mt-2 text-sm">{user.bio}</p>
                <div className="w-full mt-4">
                  <div className="flex justify-between mb-4">
                    <div>
                      <div className="font-semibold">
                        {user._count.posts.toLocaleString()}
                      </div>
                      <div className="text-sm text-muted-foreground">Posts</div>
                    </div>
                    <Separator orientation="vertical" />
                    <div>
                      <div className="font-semibold">
                        {user._count.following.toLocaleString()}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Following
                      </div>
                    </div>
                    <Separator orientation="vertical" />
                    <div>
                      <div className="font-semibold">
                        {user._count.followers.toLocaleString()}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Followers
                      </div>
                    </div>
                  </div>
                </div>
                {/* "FOLLOW & EDIT PROFILE" BUTTONS */}
                {!loggedUser ? (
                  <SignInButton mode="modal">
                    <Button className="w-full mt-4">Follow</Button>
                  </SignInButton>
                ) : loggedUser?.fullName === user.name ? (
                  <Button
                    className="w-full mt-4"
                    onClick={() => setShowEdit(true)}
                  >
                    <EditIcon className="size-4 mr-2" />
                    Edit Profile
                  </Button>
                ) : (
                  <Button
                    className="w-full mt-4"
                    onClick={handleFollow}
                    disabled={isUpdatingFollow}
                    variant={isFollowing ? "outline" : "default"}
                  >
                    {isFollowing ? "Unfollow" : "Follow"}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
        <TabsSection user={user} posts={posts} likedPosts={likedPosts}/>
      </Card>
      <EditProfile user={user} showEdit={showEdit} setShowEdit={setShowEdit} />
    </div>
  );
};

export default ClientPage;
