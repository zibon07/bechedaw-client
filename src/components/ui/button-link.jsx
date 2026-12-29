import Link from "next/link";
import { buttonVariants } from "@heroui/styles";

// A link that looks exactly like a HeroUI button.
export default function ButtonLink({ variant, size, fullWidth, className, ...props }) {
  return (
    <Link className={buttonVariants({ variant, size, fullWidth, className })} {...props} />
  );
}
