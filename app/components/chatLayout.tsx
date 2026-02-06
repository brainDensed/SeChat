"use client";
import { message, user } from "@/types";
import { messages, updateMessages } from "../store/Messages";
import { useEffect, useState } from "react";
import { decryptMessage, deriveSecretKey, encryptMessage } from "../utils/crypto";
import { Users } from "../store/Users";

export default function ChatLayout({
  user,
  forceRender,
}: {
  user: user;
  forceRender: ({ }) => void;
}) {
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState<message[]>(messages);
  const [secretKey, setSecretKey] = useState<CryptoKey>();

  async function decryptMessages() {
    const chats = await Promise.all(messages.map(async (msg) => {
      const decrypted = await decryptMessage(secretKey!, msg.iv, msg.content);
      return { ...msg, decodedMessage: new TextDecoder().decode(decrypted) };
    }));
    setChatMessages(chats);
    forceRender({});
  }

  async function genSecretKey() {
    if (user.keyPair && Users[0].keyPair && Users[1].keyPair) {
      const key = await deriveSecretKey(
        user.keyPair.privateKey,
        user.id === 1
          ? Users[1].keyPair?.publicKey
          : Users[0].keyPair?.publicKey,
      );
      setSecretKey(key);
      forceRender({})
    }
  }

  useEffect(() => {
    genSecretKey();
  }, [user, Users]);

  useEffect(() => {
    if (secretKey) {
      decryptMessages();
    }
  }, [secretKey, messages.length]);

  async function sendMessage() {
    if (!message.trim()) return;
    const encryptedMessage = await encryptMessage(secretKey!, message);
    updateMessages({
      id: messages.length + 1,
      sender: user.id,
      receiver: user.id === 1 ? 2 : 1,
      iv: encryptedMessage.iv,
      content: encryptedMessage.ciphertext,
    });
    setMessage("");
    forceRender({});
  }

  // Auto-scroll to bottom effect could be added here, but for now just layout
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender == user.id ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] px-3 py-2 rounded-lg text-sm ${msg.sender == user.id
                ? "bg-primary text-primary-foreground rounded-br-none"
                : "bg-muted text-foreground rounded-bl-none"
                }`}
            >
              {msg.decodedMessage || "Decrypting..."}
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 bg-background border-t border-border flex gap-2">
        <input
          type="text"
          placeholder="Type your message..."
          className="flex-1 bg-muted/50 border-input border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md text-sm font-medium transition-colors"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}
