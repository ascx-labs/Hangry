"use client";

import { memo, type ComponentProps, type ReactNode } from "react";
import { LoginMinimal } from "@/hangry/blocks/login-minimal";

interface LoginProps extends Omit<ComponentProps<"form">, "title" | "action"> {
  title?: string;
  description?: string;
  brand?: string;
  logo?: ReactNode;
  showSocial?: boolean;
  onProviderLogin?: (provider: "google" | "github") => void;
  loading?: boolean;
  error?: string;
  forgotPasswordHref?: string;
  signupHref?: string;
  helpHref?: string;
  termsHref?: string;
  privacyHref?: string;
}

export const Login = memo(function Login(props: LoginProps = {}) {
  return (
    <div
      data-slot="login"
      data-layout="card"
      className="@container grid min-h-full w-full place-items-center p-3 sm:p-4"
    >
      <div className="w-full max-w-md rounded-md border border-border bg-card text-card-foreground shadow-sm">
        <LoginMinimal {...props} />
      </div>
    </div>
  );
});
