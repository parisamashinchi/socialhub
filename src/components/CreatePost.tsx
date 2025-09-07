"use client";
import React, { useState } from "react";
import { Card, CardContent } from "./ui/card";
import ImageUpload from "./ImageUpload";
import toast from "react-hot-toast";
import createPost from "@/action/post.action";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { ImageIcon, Loader2Icon, SendIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { useUser } from "@clerk/nextjs";

const CreatePost = () => {
  const { user }  = useUser();
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const result = await createPost(content, image);
      if (result?.success) {
        setContent("");
        setImage("");
        setShowImageUpload(false);
        toast.success("Post created successfully!");
      }
    } catch (error) {
      toast.error("Failed to create post");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Card className="w-full pt-5">
      <CardContent>
        <div className="space-y-4">
          <div className="flex gap-4 items-center justify-items-center">
            <Avatar className="w-12 h-12">
              <AvatarImage src={user?.imageUrl || "/avatar.png"} className="rounded-full" />
            </Avatar>
            <Textarea
              placeholder="write your post here..."
              className="min-h-[80px] border-solid border resize-none rounded-full p-6 text-base"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={isLoading}
            />
          </div>

          {(showImageUpload || image) && (
            <div className="border rounded-lg p-4">
              <ImageUpload
                endpoint="imageUploader"
                value={image}
                onChange={(url) => {
                  setImage(url);
                  if (!url) setShowImageUpload(false);
                }}
              />
            </div>
          )}

          <div className="flex items-center justify-between pt-4">
            <div className="flex space-x-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-primary"
                onClick={() => setShowImageUpload(!showImageUpload)}
                disabled={isLoading}
              >
                <ImageIcon className="size-4 mr-2" />
                Photo
              </Button>
            </div>
            <Button
              className="flex items-center"
              onClick={handleSubmit}
              disabled={(!content.trim() && !image) || isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2Icon className="size-4 mr-2 animate-spin" />
                  Posting...
                </>
              ) : (
                <>
                  <SendIcon className="size-4 mr-2" />
                  Post
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CreatePost;
