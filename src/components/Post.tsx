"use client";

import { deletePost, getPosts, toggleLike } from "@/action/post.action";
import React, { useState } from "react";
import { SignInButton, useUser } from "@clerk/nextjs";
import { toast } from "react-hot-toast";
import { Card, CardContent } from "./ui/card";
import Link from "next/link";
import { Avatar, AvatarImage } from "./ui/avatar";
import { formatDistanceToNow } from "date-fns";
import { DeleteDialog } from "./DeleteDialog";
import { HeartIcon, MessageCircleIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Comment } from "./Comment";


type Posts = Awaited<ReturnType<typeof getPosts>>;
type Post = Posts[number];

const Post = ({ post, userId }: { post: Post; userId: string | null }) => {
  const {user} = useUser();
  const [isActing, setIsActing] = useState(false);
  const [isLiked, setIsLiked] = useState(
    post.likes.some((like: { userId: string }) => like.userId === userId)
  );
  const [showComments, setShowComments] = useState(false);
  const [likeCount, setLikeCount] = useState(post._count?.likes ?? 0);

  const handleLike = async () => {
    if (isActing) return;
    try {
      setIsLiked(!isLiked);
      setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
      console.log("Toggling like for post:", post.id);
      await toggleLike(post.id);
    } catch (error) {
      setIsLiked(false);
      setLikeCount(post._count?.likes ?? 0);
    } finally {
      setIsActing(false);
    }
  };

  const handleDeletePost = async () => {
    if (isActing) return;
    try {
      setIsActing(true);
      const result = await deletePost(post.id);
      if (result?.success) {
        toast.success("Post deleted successfully");
      }
    } catch (error) {
      toast.error("Failed to delete Post");
    } finally {
      setIsActing(false);
    }
  };
  return (
    <Card className="mb-5">
      <CardContent >
        <div className="space-y-4">
          <div className="flex items-start space-x-4">
            <div className="flex space-x-4 mt-5">
              <Link href={`/profile/${post.author.username}`}>
                <Avatar className="size-10">
                  <AvatarImage src={post.author.image || "/avatar.png"} />
                </Avatar>
              </Link>
              <Link
                  href={`/profile/${post.author.username}`}
                  className="font-semibold truncate"
                >
                  {post.author.name}
                </Link>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2 truncate">
                
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Link href={`/profile/${post.author.username}`}>
                    @{post.author.username}
                  </Link>
                  <span>•</span>
                  <span>
                    {formatDistanceToNow(new Date(post.createdAt))} ago
                  </span>
                </div>
              </div>
              {/* only show delete button if the user is the author of the post */}
              {userId === post.authorId && (
                <DeleteDialog
                  isActing={isActing}
                  deletePost={handleDeletePost}
                  title="Delete Post"
                  description="Are you sure to delete this post? this action can not be undone."
                />
              )}
            </div>
            <p className="mt-2 text-sm text-foreground break-words">
              {post.content}
            </p>
          </div>
          {/* POST IMAGE */}
          {post.image && (
            <div className="rounded-lg overflow-hidden">
              <img
                src={post.image}
                alt="Post image"
                className="w-full h-auto object-cover"
              />
            </div>
          )}
        </div>
        {/* LIKE & COMMENT BUTTONS */}
        <div className="flex items-center pt-2 space-x-4">
          {user ? (
            <Button
              variant="ghost"
              size="sm"
              className={`gap-2 ${
                isLiked
                  ? "text-red-500 hover:text-red-600"
                  : "hover:text-red-500"
              }`}
              onClick={handleLike}
            >
              {isLiked ? (
                <HeartIcon className="size-5 fill-current" />
              ) : (
                <HeartIcon className="size-5" />
              )}
              <span>{likeCount}</span>
            </Button>
          ) : (
            <SignInButton mode="modal">
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground gap-2"
              >
                <HeartIcon className="size-5" />
                <span>{likeCount}</span>
              </Button>
            </SignInButton>
          )}

          <Button
            variant="ghost"
            size="sm"
            className=" gap-2 hover:text-blue-500"
            onClick={() => setShowComments((prev) => !prev)}
          >
            <MessageCircleIcon
              className={`size-5 ${
                showComments ? "fill-blue-500 text-blue-500" : ""
              }`}
            />
            <span>{post.comments.length}</span>
          </Button>
       
        </div>
         {showComments && <Comment post={post}  />}
      </CardContent>
    </Card>
  );
};

export default Post;
