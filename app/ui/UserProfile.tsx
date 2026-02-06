"use client";
import { useEffect } from "react";
import ChatLayout from "../components/chatLayout";
import { updateUser } from "../store/Users";
import { genKey } from "../utils/crypto";
import { user } from "@/types";

export default function UserProfile({ user, forceRender }: { user: user, forceRender: ({}) => void }) {
  useEffect(() => {
    async function setupUserKey() {
      if (user && !user.keyPair) {
        const keyPair = await genKey();
        const updatedUser = {
          ...user,
          privateKey: keyPair?.privateKey,
          publicKey: keyPair?.publicKey,
          keyPair: keyPair?.keyPair,
        };
        updateUser(updatedUser);
        forceRender({});
      }
    }
    setupUserKey();
  }, [user]);
  return (
    <div className="flex flex-col h-150 w-full bg-card text-card-foreground rounded-xl shadow-sm border border-border overflow-hidden">
      <div className="p-4 border-b border-border bg-muted/30">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          User {user.id}
        </h2>
        <div className="text-xs text-muted-foreground mt-1 font-mono truncate">
          <span className="font-semibold">Public Key:</span> {user?.publicKey ? user?.publicKey.substring(0, 20) + "..." : "Generating..."}
        </div>
      </div>
      <div className="flex-1 overflow-hidden flex flex-col p-0">
        <ChatLayout user={user} forceRender={forceRender} />
      </div>
    </div>
  );
}
