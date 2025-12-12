"use client";

import { Activity, useState } from "react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import LoginForm from "../forms/LoginForm";
import RegisterForm from "../forms/RegisterForm";
import { AUTH_WORDING } from "@/shared/constants/wordings/auth-wording.constant";

export default function AgentLoginButton() {
  const [formNameForShow, setFormNameForShow] = useState(AUTH_WORDING.LOGIN);
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="font-semibold px-4 py-2">Agent Login</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Agent Login</DialogTitle>
          <DialogDescription>
            Enter your email and password to log in to your account.
          </DialogDescription>
        </DialogHeader>
        <Activity
          mode={formNameForShow === AUTH_WORDING.LOGIN ? "visible" : "hidden"}
        >
          <LoginForm />
        </Activity>
        <Activity
          mode={
            formNameForShow === AUTH_WORDING.REGISTER ? "visible" : "hidden"
          }
        >
          <RegisterForm />
        </Activity>
        <DialogFooter className="center-flex">
          <Activity
            mode={formNameForShow === AUTH_WORDING.LOGIN ? "visible" : "hidden"}
          >
            <p>Don&apos;t have an account?</p>
            <Button
              onClick={() => setFormNameForShow(AUTH_WORDING.REGISTER)}
              variant={"link"}
              className={"-ml-4 "}
            >
              Register Now
            </Button>
          </Activity>
          <Activity
            mode={
              formNameForShow === AUTH_WORDING.REGISTER ? "visible" : "hidden"
            }
          >
            <p>Already have an account?</p>
            <Button
              onClick={() => setFormNameForShow(AUTH_WORDING.LOGIN)}
              variant={"link"}
              className={"-ml-4 "}
            >
              Sign In
            </Button>
          </Activity>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
