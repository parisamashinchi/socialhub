"use server";

import { getUserID } from "./user.action";
import { prisma } from "@/lib/prisma";

export async function getNotifications() {
  try {
    const userId = await getUserID();
    if (!userId) return;
    const notifications = await prisma.notification.findMany({
      where: {
        userId,
      },
      // give creator , post, comment notifications info
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            username: true,
            image: true,
          },
        },
        post: {
          select: {
            id: true,
            content: true,
            image: true,
          },
        },
        comment: {
          select: {
            id: true,
            content: true,
            createdAt: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return notifications;
  } catch (error) {
      throw new Error("Failed to fetch notifications");
  }
}
export async function markAsReadNotification(ids: string[]) {
  try {
    await prisma.notification.updateMany({
      where: {
        id: {
          in: ids,
        },
      },
      data: {
        read: true,
      },
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: "Mark notification as read failed" };
  }
}
