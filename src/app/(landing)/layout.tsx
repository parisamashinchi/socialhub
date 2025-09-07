import Sidebar from "@/components/Sidebar";
import { Toaster } from "react-hot-toast";
import Follow from "@/components/Follow";
import { currentUser } from "@clerk/nextjs/server";

export default async function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await currentUser();
  return (
    <>
      <div className="hidden  lg:block lg:col-span-3">
        <Sidebar />
      </div>
      <Toaster />
      <div className="lg:col-span-6 space-y-4 ">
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
