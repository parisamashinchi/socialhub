"use client";
import React, { useState } from "react";
import { Button } from "./ui/button";
import toast from "react-hot-toast";
import { followUser } from "@/action/user.action";
import { Loader, Plus } from "lucide-react";

const FollowButton = ({ userId }: { userId: string }) => {
  const [isLoading, setIsLoading] = useState(false);
  const handleFollow = async () => {
    setIsLoading(true);
    try {
      const result = await followUser(userId);
      if(!result?.success){
        toast.error(result?.error || "An error occurred while following the user");
      } else {
        toast.success("Following the user successfully");
      }
    } catch (error) {
      toast.error("Something went wrong while following the user");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Button
      variant="secondary"
      onClick={() => handleFollow()}
      disabled={isLoading}
    >
      {isLoading ? (
        <Loader className="size-5 animate-spin" />
      ) : (
        <>
          <Plus /> Follow
        </>
      )}
    </Button>
  );
};

export default FollowButton;
