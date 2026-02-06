"use client";
import { useState } from "react";
import UserLayout from "./ui/UserLayout";

export default function Home() {
  const [, forceRender] = useState({});
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 md:p-8">
      <UserLayout forceRender={forceRender} />
    </div>
  );
}
