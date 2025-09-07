"use client"
import { getPosts } from "@/action/post.action";
import { useState } from "react";
import { SignInButton, useUser } from "@clerk/nextjs";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { formatDistanceToNow } from "date-fns";
import {LogInIcon } from "lucide-react";
import React from "react";
import { createComment } from "@/action/post.action";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { toast } from "react-hot-toast";

type Post = Awaited<ReturnType<typeof getPosts>>[0];

export const Comment =  ({ post }: { post: Post }) => {
  const [comment, setComment] = useState("");
  const [isActing, setIsActing] = useState(false);

  const {user} =  useUser();
  const handleCreateComment = async () => {
    if (!comment.trim() || isActing) return;
    try {
      setIsActing(true);
      const result = await createComment(post.id, comment);
      if (result?.success) {
        toast.success(" Comment created Successfully");
        setComment("");
      }
    } catch (error) {
      toast.error(" Failed to create comment");
    } finally {
      setIsActing(false);
    }
  };
  return (
    <div className="space-y-4 pt-4 border-t">
      {user ? (
        <div className="flex space-x-3 ">
          <Avatar className="size-8 mt-2">
            <AvatarImage src={user?.imageUrl || "/avatar.png"} className="rounded-full"/>
          </Avatar>
          <div className="flex-1">
            <Textarea
              placeholder="Add a comment..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="min-h-[10px] border-solid border resize-none rounded-full py-2 px-4 text-base"
            />
            <div className="flex justify-end mt-2">
              <Button
                size="sm"
                onClick={handleCreateComment}
                className="flex items-center gap-2"
                disabled={!comment.trim() || isActing}
              >
                {isActing ? (
                  "Posting..."
                ) : (
                  <>
                    Comment
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex justify-center p-4 border rounded-lg bg-muted/50">
          <SignInButton mode="modal">
            <Button variant="outline" className="gap-2">
              <LogInIcon className="size-4" />
              Sign in to comment
            </Button>
          </SignInButton>
        </div>
      )}
       <div className="space-y-4">
        {post.comments.map((comment) => (
          <div key={comment.id} className="flex space-x-3">
            <Avatar className="size-8 ">
              <AvatarImage src={comment.author.image || "/avatar.png"} className="rounded-full" />
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-medium text-sm">
                  {comment.author.name}
                </span>
                <span className="text-sm text-muted-foreground">
                  @{comment.author.username}
                </span>
                <span className="text-sm text-muted-foreground">·</span>
                <span className="text-sm text-muted-foreground">
                  {formatDistanceToNow(new Date(comment.createdAt))} ago
                </span>
              </div>
              <p className="text-sm break-words">{comment.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
