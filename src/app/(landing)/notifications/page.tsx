"use client";
import { getNotifications, markAsReadNotification } from "@/action/notification.action";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { formatDistanceToNow } from "date-fns";
import { ScrollArea } from "@/components/ui/scroll-area";


type Notifications = Awaited<ReturnType<typeof getNotifications>>;
const NotificationsPage = () => {
  const [notifications, setNotifications] = useState<Notifications>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchNotification = async () => {
      setIsLoading(true);
      try {
        const response = await getNotifications();
        setNotifications(response);
         const unreadIds = response?.filter((notification: {read: boolean}) => !notification.read).map((notification) => notification.id) ?? [];
        if (unreadIds.length > 0) await markAsReadNotification(unreadIds);
      } catch (error) {
        toast.error("Failed to receive notifications");
      } finally {
        setIsLoading(false);
      }
    };
    fetchNotification();
  }, []);

 
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <CardTitle>Notifications</CardTitle>
            <span className="text-sm text-muted-foreground">
              {notifications?.filter((notif) => !notif.read).length} unread
            </span>
          </div>
        </CardHeader>
      
      <CardContent className="p-0">
        {isLoading ? (
          <div className="flex items-center space-x-4">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        ) : (
          <ScrollArea className="h-[calc(100vh-12rem)]">
            {notifications?.length === 0 ? (
              <div className="p-4 text-center text-muted-foreground">
                No notifications yet
              </div>
            ) : (
              notifications?.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex items-start gap-4 p-4 border-b hover:bg-muted/25 transition-colors ${
                    !notification.read ? "bg-muted/50" : ""
                  }`}
                >
                  <Avatar className="mt-1">
                    <AvatarImage
                      src={notification.creator.image ?? "/avatar.png"}
                      className="w-10 h-10 rounded-full"
                    />
                  </Avatar>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <span>
                        <span className="font-medium text-bold">
                          {notification.creator.name ??
                            notification.creator.username}
                        </span>{" "}
                        { notification.type === "LIKE"
                          ? "liked your post"
                          : notification.type === "FOLLOW"
                          ? "started following you"
                          : "commented on your post"}
                      </span>
                    </div>

                    {notification.post &&
                      (notification.type === "LIKE" ||
                        notification.type === "COMMENT") && (
                        <div className="pl-6 space-y-2">
                          <div className="text-sm text-muted-foreground rounded-md p-2 bg-muted/30 mt-2">
                            <p>{notification.post.content}</p>
                            {notification.post.image && (
                              <img
                                src={notification.post.image}
                                alt="Post content"
                                className="mt-2 rounded-md w-full max-w-[200px] h-auto object-cover"
                              />
                            )}
                          </div>

                          {notification.type === "COMMENT" &&
                            notification.comment && (
                              <div className="text-sm p-2 bg-accent/50 rounded-md">
                                {notification.comment.content}
                              </div>
                            )}
                        </div>
                      )}

                    <p className="text-sm text-muted-foreground pl-6">
                      {formatDistanceToNow(new Date(notification.createdAt), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                </div>
              ))
            )}
          </ScrollArea>
        )}
      </CardContent>
      </Card>
    </div>
  );
};

export default NotificationsPage;
