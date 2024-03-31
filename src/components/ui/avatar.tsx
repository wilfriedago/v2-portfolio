import Image from "next/image";
import Link from "next/link";

import { cx, tw } from "@/utils/cx";

export const AvatarContainer = tw.div`size-10 rounded-full bg-white/90 p-0.5 shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5 backdrop-blur dark:bg-zinc-800/90 dark:ring-white/10`;

export const Avatar = ({ large = false, className, ...props }) => {
  return (
    <Link href="/" aria-label="Home" className={cx(className, "pointer-events-auto")} {...props}>
      <Image
        src={avatarImage}
        alt=""
        sizes={large ? "4rem" : "2.25rem"}
        className={cx("rounded-full bg-zinc-100 object-cover dark:bg-zinc-800", large ? "size-16" : "size-9")}
        priority
      />
    </Link>
  );
};
