import { user } from "@/types";

export let Users: user[] = [
  {
    id: 1,
    name: "Alice",
  },
  {
    id: 2,
    name: "Bob",
  },
];

export function updateUser(updatedUser: user) {
  Users = Users.map((user) =>
    user.id === updatedUser.id ? updatedUser : user,
  );
}
