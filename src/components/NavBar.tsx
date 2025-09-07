import Link from "next/link";
import MobileNavMenu from "./MobileNavMenu";
import NavMenu from "./NavMenu";
import { currentUser } from "@clerk/nextjs/server";
import { postUser } from "@/action/user.action";

async function Navbar() {
  const user = await currentUser();
  if (user) await postUser(); 

  return (
    <nav className="sticky top-0 w-full border-b z-50 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-5 lg:px-0">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold  font-mono ">
              SocialHub
            </Link>
          </div>
          <NavMenu />
          <MobileNavMenu />
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
