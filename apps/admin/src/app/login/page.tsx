"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-sm p-6 space-y-6">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="w-8 h-8 bg-black rounded-sm" />
        </div>

        {/* Title */}
        <h1 className="text-center text-xl font-semibold">Sign in</h1>

        {/* Form */}
        <div className="space-y-4">
          <div className="space-y-2 text-left">
            <Label>Email</Label>
            <Input placeholder="Email address" />
          </div>

          <div className="space-y-2 text-left relative">
            <Label>Password</Label>
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-[38px] text-gray-400"
            >
              👁
            </button>
          </div>

          <Button className="w-full">Sign in</Button>
        </div>

        {/* Extra */}
        <p className="text-sm text-center text-gray-500 hover:underline cursor-pointer">
          Forgot your password?
        </p>

        <div className="text-sm text-center text-gray-500">
          Don’t have an account?
        </div>

        <Button variant="outline" className="w-full">
          Create new account
        </Button>
      </Card>
    </div>
  );
}