"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { FormEvent, useState } from "react";

const LoginForm = () => {
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    setError("");
    // TODO: call the real authentication method here.
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="md:w-[30%] sm:w-[70%] w-full space-y-4"
    >
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input type="email" id="email" name="email" placeholder="email" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          type="password"
          id="password"
          name="password"
          placeholder="password"
        />
      </div>
      {error && (
        <p className="text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" className="w-full">
        Login
      </Button>
      <Link href="/" className="block text-center text-sm underline">
        Back to home
      </Link>
    </form>
  );
};

export default LoginForm;
