"use client";
import {
  Bell,
  Home,
  LogOut,
  Menu,
  User,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useAuth, SignOutButton, SignInButton } from "@clerk/nextjs";
import { useState } from "react";
import ThemeToggle from "@/components/Theme-toggle";

const MobileNavMenu = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  const { isSignedIn } = useAuth();
  return (
    <div className="flex gap-2 md:hidden ">
      <ThemeToggle />
      <Sheet open={toggleMenu} onOpenChange={setToggleMenu}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col  mt-6">
            <Button
              variant="link"
              className="flex items-center gap-3 justify-start"
              asChild
            >
              <Link href="/">
                <Home className="w-4 h-4" />
                Home
              </Link>
            </Button>
            {isSignedIn && (
              <>
                <Button
                  variant="link"
                  className="flex items-center gap-3 justify-start"
                  asChild
                >
                  <Link href="/notifications">
                    <Bell className="w-4 h-4" />
                    Notifications
                  </Link>
                </Button>
                <Button
                  variant="link"
                  className="flex items-center gap-3 justify-start"
                  asChild
                >
                  <Link href="/profile">
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                </Button>
              </>
            )}
          </nav>
          <SheetFooter>
            {isSignedIn ? (
              <SignOutButton>
                <Button
                  variant="ghost"
                  className="flex items-center gap-3 justify-start w-full"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </SignOutButton>
            ) : (
              <SignInButton mode="modal">
                <Button variant="default" className="w-full">
                  Sign In
                </Button>
              </SignInButton>
            )}
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};
export default MobileNavMenu;
