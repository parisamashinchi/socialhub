"use client";
import { getUserProfile, getUserPosts } from "@/action/profile.action";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@radix-ui/react-tabs";
import { FileTextIcon, HeartIcon } from "lucide-react";
import React from "react";
import PostCard from "@/components/PostCard";

type User = Awaited<ReturnType<typeof getUserProfile>>;
type Posts = Awaited<ReturnType<typeof getUserPosts>>;
interface TabsSectionType {
  posts: Posts;
  likedPosts: Posts;
  user: NonNullable<User>;
}
const TabsSection = ({ posts, likedPosts, user }: TabsSectionType) => {
  return (
    <Tabs defaultValue="posts" className="mb-10">
      <TabsList className="flex justify-center gap-10 w-full  border-b">
        <TabsTrigger
          value="posts"
          className="flex items-center gap-2  data-[state=active]:border-b-2 data-[state=active]:border-primary
               data-[state=active]:bg-transparent px-6 font-semibold"
        >
          <FileTextIcon className="size-4" />
          Posts
        </TabsTrigger>
        <TabsTrigger
          value="likes"
          className="flex items-center gap-2  data-[state=active]:border-b-2 data-[state=active]:border-primary
               data-[state=active]:bg-transparent px-6 font-semibold"
        >
          <HeartIcon className="size-4" />
          Likes
        </TabsTrigger>
      </TabsList>

      <TabsContent value="posts" className="mt-6">
        <div className="space-y-6 px-10">
          {posts && posts.length > 0 ? (
            posts.map((post) => (
              <PostCard key={post.id} post={post} userId={user.id} />
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No posts yet
            </div>
          )}
        </div>
      </TabsContent>

      <TabsContent value="likes" className="mt-6">
        <div className="space-y-6 px-10">
          {likedPosts && likedPosts.length > 0 ? (
            likedPosts.map((post) => (
              <PostCard key={post.id} post={post} userId={user.id} />
            ))
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              No liked posts to show
            </div>
          )}
        </div>
      </TabsContent>
    </Tabs>
  );
};
export default TabsSection;
