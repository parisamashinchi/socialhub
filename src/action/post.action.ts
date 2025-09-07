"use server";

import { revalidatePath } from "next/cache";
import { getUserID } from "./user.action";
import { prisma } from "@/lib/prisma";

export default async function createPost(content: string, image: string) {
  const userId = await getUserID();
  if (!userId) return;
  try {
    const post = await prisma.post.create({
      data: {
        content,
        image,
        authorId: userId,
      },
    });
    revalidatePath("/"); // revalidate the home page to show the new post
    return { success: true, post };
  } catch (error) {
    console.log("Error creating Post:", error);
    return { success: false, error: "Failed to create post" };
  }
}

export async function getPosts() {
  try {
    const posts = await prisma.post.findMany({
      orderBy: {
        createdAt: "desc",
      },
      include: {
        author: {
          select: {
            username: true,
            name: true,
            image: true,
          },
        },
        comments: {
          include: {
            author: {
              select: {
                username: true,
                name: true,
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
          },
        },
      },
    });
    return posts;
  } catch (error) {
    throw new Error("Failed to fetch posts");
  }
}

export async function toggleLike(postId: string) {
  try {
    const userId = await getUserID();
    if (!userId) return;

    //check if user has already liked the post
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId,
          postId,
        },
      },
    });
    const post = await prisma.post.findUnique({
      where: { id: postId },
      select: { authorId: true },
    });
     if (!post) throw new Error("Post not found");

    if (existingLike) {
      // if user has already liked the post, remove the like
      await prisma.like.delete({
        where: {
          userId_postId: {
            userId,
            postId,
          },
        },
      });
    } else {
      // if user has not liked the post , add the like and make notification
      await prisma.$transaction([
        prisma.like.create({
          data: {
            userId,
            postId,
          },
        }),
        prisma.notification.create({
          data: {
            userId: post.authorId, // who created the post, receive the notification
            type: "LIKE",
            postId,
            creatorId: userId, // who liked the post
          },
        }),
      ]);
    }

    revalidatePath("/"); // revalidate the home page to update the like count
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to toggle like" };
  }
}

export async function createComment(postId: string, content: string) {
  const userId = await getUserID();
  if (!userId) return;
  if (!content) throw new Error("Content is required"); //check if content is empty

  const post = await prisma.post.findUnique({
    where: {
      id: postId,
    },
    select: {
      authorId: true,
    },
  });
  if (!post) throw new Error("Post not found"); //check if post exists
  try {
    const comment = await prisma.$transaction(async (tx) => {
      const newComment = await tx.comment.create({
        data: {
          content,
          postId,
          authorId: userId,
        },
      });
      await tx.notification.create({
        data: {
          userId: post.authorId, // who created the post , receive the notification
          type: "COMMENT",
          postId,
          creatorId: userId,
          commentId: newComment.id, // who commented on the post
        },
      });
      return [newComment];
    });
    revalidatePath("/"); // revalidate the home page to show the new comment
    return { success: true, comment };
  } catch (error) {
    return { success: false, error: "Failed to create comment" };
  }
}

export async function deletePost(postId: string) {
  const userId = await getUserID();
  if (!userId) return;
  try {
    await prisma.post.delete({
      where: {
        id: postId,
        authorId: userId, // ensure that the user is the author of the post
      },
    });
    revalidatePath("/"); // revalidate the home page to remove the deleted post
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to delete post" };
  }
}
