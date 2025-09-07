import Follow from "@/components/Follow";
import { Toaster } from "react-hot-toast";
import { currentUser } from "@clerk/nextjs/server";

export default async function ProfileLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await currentUser();
  return (
    <>
      <Toaster />
      <div className="lg:col-span-9 space-y-4 ">
        <div className="min-h-screen">{children}</div>
      </div>
      {user && (
        <div className="hidden lg:block  lg:col-span-3 sticky top-10">
          <Follow />
        </div>
      )}
    </>
  );
}
