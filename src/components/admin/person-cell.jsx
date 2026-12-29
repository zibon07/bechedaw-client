import UserAvatar from "@/components/ui/user-avatar";

export default function PersonCell({ user, detail }) {
  if (!user) return <span className="text-muted">Removed account</span>;
  return (
    <div className="flex min-w-0 items-center gap-3 text-left">
      <UserAvatar user={{ name: user.name, image: user.profileImage }} />
      <div className="min-w-0">
        <p className="truncate font-medium">{user.name}</p>
        <p className="break-all text-muted">{detail ?? user.email}</p>
      </div>
    </div>
  );
}
