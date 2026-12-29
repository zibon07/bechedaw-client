import { Avatar } from "@heroui/react";

export default function UserAvatar({ user, size = "sm" }) {
  const initials = (user.name || "?")
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <Avatar size={size}>
      {user.image && <Avatar.Image src={user.image} alt="" />}
      <Avatar.Fallback>{initials}</Avatar.Fallback>
    </Avatar>
  );
}
