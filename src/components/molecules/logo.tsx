import { Image, Link } from "@/components/atoms"
import { PAGES, SITE_METADATA } from "@/shared/constants"
import { cx } from "@/utils/cx"

type LogoProps = React.AnchorHTMLAttributes<HTMLAnchorElement>

export const Logo = ({ className, ...props }: Readonly<LogoProps>) => {
  return (
    <Link title="Navigate to Home page" href={PAGES.HOME} className={cx("", className)} {...props}>
      <Image src="/images/portrait.png" alt={SITE_METADATA.author.handle} width={38} height={38} />
    </Link>
  )
}
