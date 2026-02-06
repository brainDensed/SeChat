"use client";
import { Users } from "../store/Users";
import UserProfile from "./UserProfile";

export default function UserLayout({ forceRender }: { forceRender: ({}) => void }) {

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl mx-auto p-4">
      {Users.map((user) => (
        <div key={user.id} className="border-r last:border-r-0 md:border-r-0 border-border">
          <UserProfile user={user} forceRender={forceRender} />
        </div>
      ))}
    </div>
  );
}
