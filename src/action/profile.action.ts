"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { getUserID } from "./user.action";
import { revalidatePath } from "next/cache";


export async function getUserProfile(username: string) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        username,
      },
      select: {
        id: true,
        name: true,
        image: true,
        username: true,
        bio: true,
        email: true,
        website: true,
        location: true,
        createdAt: true,
        _count: {
          select: {
            followers: true,
            following: true,
            posts: true,
          },
        },
      },
    });
    return user;
  } catch (error) {
    throw new Error("Failed to fetch profile");
  }
}

export async function getUserPosts(userId: string) {
  try {
    const posts = await prisma.post.findMany({
      where: {
        authorId: userId,
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            image: true,
          },
        },
        comments: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                username: true,
                image: true,
              },
            },
          },
          orderBy: {
            createdAt: "asc",
          },
        },
        likes: {
          select: {
            userId: true,
          },
        },
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return posts ;
  } catch (error) {
    throw new Error("Failed to fetch user posts");
  }
}

export async function getUserLikedPosts(userId: string) {
  try {
    const postsLiked = await prisma.post.findMany({
      where: {
        likes: {
          some: {
            userId,
          },
        },
      },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            username: true,
            image: true,
          },
        },
        comments: {
          include: {
            author: {
              select: {
                id: true,
                name: true,
                username: true,
                image: true,
              },
            },
          },
          orderBy: {
            createdAt: "asc",
          },
        },
        likes: {
          select: {
            userId: true,
          },
        },
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return postsLiked;
  } catch (error) {
    throw new Error("Failed to fetch liked posts");
  }
}

export async function isUserFollowing(userId: string) {
  const currentUserId = await getUserID();
  if (!currentUserId) return false;

  try {
    const isFollow = await prisma.follows.findUnique({
      where: {
        followerId_followingId: {
          followerId: currentUserId,
          followingId: userId,
        },
      },
    });
    return !!isFollow;
  } catch (error) {
    return false;
  }
}

export async function updateProfile(data: FormData) {

  try {
    const { userId } = await auth();
    console.log(userId, 'user');
    if (!userId) throw new Error("unauthorized. User could not found");
    const name = data.get("name") as string;
    const bio = data.get("bio") as string;
    const location = data.get("location") as string;
    const website = data.get("website") as string;

    const user = await prisma.user.update({
      where: {
        clerkId: userId,
      },
      data: {
        name,
        bio,
        location,
        website,
      },
    });
   
    revalidatePath("/profile");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Update profile failed" };
  }
}
