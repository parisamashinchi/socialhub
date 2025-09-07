"use server";

import { prisma } from "@/lib/prisma";
import { auth, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function postUser() {
  try {
    const authData = await auth();
    const user = await currentUser();

    if (!authData?.userId || !user) return;

    //check whether the user already exists in the database
    const existingUser = await prisma.user.findUnique({
      where: {
        clerkId: authData.userId,
      },
    });

    if (existingUser) return existingUser;

    //create a new user in the database`
    const newUser = await prisma.user.create({
      data: {
        clerkId: authData.userId,
        name: `${user.firstName ?? ""} ${user.lastName ?? ""}`,
        username:
          user.username ?? `${user.firstName ?? ""} ${user.lastName ?? ""}`,
        email: user.emailAddresses[0].emailAddress,
        image: user.imageUrl,
      },
    });
    return newUser;
  } catch (error) {
    console.error("Error creating user:", error);
  }
}

export async function getUserByClerkId(clerkId: string) {
  try {
    const user = await prisma.user.findUnique({
      where: {
        clerkId,
      },
      include: {
        _count: {
          select: {
            posts: true,
            followers: true,
            following: true,
          },
        },
      },
    });
    return user;
  } catch (error) {
    console.log("Error fetching user:", error);
  }
}

export async function getUserID() {
  const { userId: clerkId } = await auth();
  if (!clerkId) return null;

  //find the user by clerkId to reach out to the user id
  const user = await getUserByClerkId(clerkId);
  if (!user) throw new Error("User not found");

  return user.id;
}

export async function getUsersRandomly() {
  const userId = await getUserID();
  if (!userId) return [];

  // fetch users randomly excluding the current user and
  // users that are followed by the current user and limit to 5 users

  try {
    const randomUsers = await prisma.user.findMany({
      where: {
        AND: [
          { NOT: { id: userId}},
          { NOT: { followers: {some:{followerId:userId}}} }
        ],
      },
      select: {
        id: true,
        name: true,
        username: true,
        image: true,
        _count: {
          select: {
            followers: true,
          },
        },
      },
    });

    return randomUsers;
  } catch (error) {
    console.log("Error fetching random users:", error);
    return [];
  }
}

export async function followUser(followedUserId: string) {
  
  try {
    const userId = await getUserID();
    if (!userId) return;
    //check if the user is already following itself
    if (userId === followedUserId)
      throw new Error("You can not follow yourself");

    //check if the user is already following the user
    const isFollowing = await prisma.follows.findUnique({
      where: {
        followerId_followingId: {
          followerId: userId,
          followingId: followedUserId,
        },
      },
    });
    if (isFollowing) {
      //if it is followed before unfollow the user
      await prisma.follows.delete({
        where:{
          followerId_followingId:{
            followerId: userId,
            followingId: followedUserId
          }
        }
      })
    } else {
      // if not followed the user, follow the user
      // and create a notification for the user and if both must be done in transactions otherwise it can be ignored
      await prisma.$transaction([
        prisma.follows.create({
          data: {
            followerId: userId,
            followingId: followedUserId,
          },
        }),
        prisma.notification.create({
          data: {
            userId: followedUserId,
            type: 'FOLLOW',
            creatorId: userId
          }
        })
      ]);
    }
    revalidatePath('/')
    return { success: true, message: "User followed successfully" };
  } catch (error) {
    return {
      success: false,
      error: "Something went wrong while following the user ",
    };
  }
}
