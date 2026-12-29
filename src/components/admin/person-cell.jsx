import Link from "next/link";
import UserAvatar from "@/components/ui/user-avatar";

export default function PersonCell({ user, href }) {
  if (!user) return <span className="text-muted">Removed account</span>;
  return (
    <div className="flex min-w-0 items-center gap-3 text-left">
      <UserAvatar user={{ name: user.name, image: user.profileImage }} />
      <div className="min-w-0">
        {href ? (
          <Link
            href={href}
            className="block truncate font-medium hover:text-accent hover:underline"
          >
            {user.name}
          </Link>
        ) : (
          <p className="truncate font-medium">{user.name}</p>
        )}
        <p className="break-all text-muted">{user.email}</p>
      </div>
    </div>
  );
}
