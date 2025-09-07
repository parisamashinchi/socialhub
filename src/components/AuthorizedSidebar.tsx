import React from "react";
import {
  Card,
  CardContent,
} from "./ui/card";
import { getUserByClerkId } from "@/action/user.action";
import { currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import Image from "next/image";
import { MapPinIcon, LinkIcon } from "lucide-react";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { Separator } from "@radix-ui/react-separator";

const AuthorizedSidebar = async ({profileImg}: {profileImg:string}) => {
  const userAuth = await currentUser();
  const user = userAuth?.id && (await getUserByClerkId(userAuth.id));
  if (!user) return null;
  return (
    <div className="sticky top-20 ">
      <Card>
        <Image
          src="/sidebar-bg.jpg"
          width="300"
          height="100"
          className="w-full h-20 object-cover rounded-t-lg"
          alt="sidebar background"
        />
        <CardContent className="pt-6">
          <div className="flex flex-col items-start  top-[-50px] relative">
            <Link
              href={`/profile/${user?.username}`}
              className="flex flex-col items-center justify-center"
            >
              <Avatar className="w-20 h-20 border-2 rounded-full ">
                <AvatarImage
                  src={profileImg || "/avatar.png"}
                  className="rounded-full "
                />
              </Avatar>

              <div className="mt-4 space-y-1">
                <h3 className="font-semibold">{user?.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {user?.username}
                </p>
              </div>
            </Link>

            {user?.bio && (
              <p className="mt-3 text-sm text-muted-foreground">{user?.bio}</p>
            )}

            <div className="w-full">
              <Separator className="my-4" />
              <div className="flex justify-start gap-2">
                <div>
                  <p className="font-medium">{user?._count.following}</p>
                  <p className="text-xs text-muted-foreground">Following</p>
                </div>
                <Separator orientation="vertical" />
                <div>
                  <p className="font-medium">{user?._count.followers}</p>
                  <p className="text-xs text-muted-foreground">Followers</p>
                </div>
              </div>
              <Separator className="my-4" />
            </div>

            <div className="w-full space-y-2 text-sm">
              <div className="flex items-center text-muted-foreground">
                <MapPinIcon className="w-4 h-4 mr-2" />
                {user?.location || "No location"}
              </div>
              <div className="flex items-center text-muted-foreground">
                <LinkIcon className="w-4 h-4 mr-2 shrink-0" />
                {user?.website ? (
                  <a
                    href={`https://${user?.website}`}
                    className="hover:underline truncate"
                    target="_blank"
                    rel="noreferrer"
                  >
                    {user?.website}
                  </a>
                ) : (
                  "No website"
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AuthorizedSidebar;
