import { signOut } from "@/app/admin/actions";

export default function SignOutButton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <form action={signOut}>
      <button
        type="submit"
        className={
          className ||
          "text-sm text-muted transition-colors hover:text-foreground"
        }
      >
        Sign out
      </button>
    </form>
  );
}
