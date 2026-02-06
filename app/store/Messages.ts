import { message } from "@/types";

export const messages: message[] = []

export function updateMessages(newMessage: message) {
    messages.push(newMessage);
}