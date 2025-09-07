import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "./ui/button";

const UnauthorizedSidebar = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome</CardTitle>
        <CardDescription>
          Please Login to access your account and connect to others.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <SignInButton mode="modal">
          <Button variant="default" className="w-full">
            Sign In
          </Button>
        </SignInButton>
      </CardContent>
      <CardFooter>
        <SignUpButton mode="modal">
          <Button variant="outline" className="w-full">
            Sign up
          </Button>
        </SignUpButton>
      </CardFooter>
    </Card>
  );
};

export default UnauthorizedSidebar;
