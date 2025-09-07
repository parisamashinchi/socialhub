import { currentUser } from "@clerk/nextjs/server";
import { Bell, Home, User } from "lucide-react";
import { SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";
import ThemeToggle from "@/components/Theme-toggle";

const NavMenu = async () => {
  const user = await currentUser();
  return (
    <div>
      {user ? (
        <div className="hidden md:flex gap-4  items-center space-x-4">
          <Button
            variant="link"
            className="flex lg:flex-col items-center gap-0"
            asChild
          >
            <Link href="/">
              <Home />
              <span className="hidden lg:inline">Home</span>
            </Link>
          </Button>
          <Button
            variant="link"
            className="flex lg:flex-col items-center gap-0"
            asChild
          >
            <Link href="/notifications">
              <Bell />
              <span className="hidden lg:inline">Notifications</span>
            </Link>
          </Button>
          <Button
            variant="link"
            className="flex lg:flex-col items-center gap-0 "
            asChild
          >
            <Link
              href={`/profile/${
                user.username ?? `${user.firstName ?? ""}${user.lastName ?? ""}`
              }`}
            >
              <User />
              <span className="hidden lg:inline">Profile</span>
            </Link>
          </Button>
          <UserButton />
          <ThemeToggle />
        </div>
      ) : (
        <div className="hidden md:flex gap-4  items-center space-x-4">
          <ThemeToggle />
          <SignInButton mode="modal">
            <Button variant="default">Sign In</Button>
          </SignInButton>
        </div>
      )}
    </div>
  );
};

export default NavMenu;
