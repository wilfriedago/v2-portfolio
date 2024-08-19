import * as runtime from "react/jsx-runtime"

import { cx } from "@/utils/cx"

const components = {
  h1: ({ children, className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className={cx("mt-2 scroll-m-20 text-4xl font-bold tracking-tight", className)} {...props}>
      {children}
    </h1>
  ),
  h2: ({ children, className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className={cx("mt-10 scroll-m-20 pb-1 text-3xl font-semibold tracking-tight first:mt-0", className)} {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className={cx("mt-8 scroll-m-20 text-2xl font-semibold tracking-tight", className)} {...props}>
      {children}
    </h3>
  ),
  h4: ({ children, className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4 className={cx("mt-8 scroll-m-20 text-xl font-semibold tracking-tight", className)} {...props}>
      {children}
    </h4>
  ),
  h5: ({ children, className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h5 className={cx("mt-8 scroll-m-20 text-lg font-semibold tracking-tight", className)} {...props}>
      {children}
    </h5>
  ),
  h6: ({ children, className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h6 className={cx("mt-8 scroll-m-20 text-base font-semibold tracking-tight", className)} {...props}>
      {children}
    </h6>
  ),
  p: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className={cx("leading-7 [&:not(:first-child)]:mt-6 text-zinc-600 dark:text-zinc-400", className)} {...props} />
  ),
  a: ({ children, className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className={cx("font-medium underline underline-offset-4", className)} {...props}>
      {children}
    </a>
  ),
  ul: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className={cx("my-6 ml-6 list-disc", className)} {...props} />
  ),
  ol: ({ className, ...props }: React.OlHTMLAttributes<HTMLOListElement>) => (
    <ol className={cx("my-6 ml-6 list-decimal", className)} {...props} />
  ),
  li: ({ className, ...props }: React.LiHTMLAttributes<HTMLLIElement>) => (
    <li className={cx("mt-2 no-underline text-wrap", className)} {...props} />
  ),
  blockquote: ({ className, ...props }: React.BlockquoteHTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className={cx("[&>*]:text-muted-foreground mt-6 border-l-2 pl-6 italic", className)} {...props} />
  ),
  img: ({ className, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    <img className={cx("rounded-md border", className)} alt={alt} {...props} />
  ),
  hr: ({ ...props }: React.HTMLAttributes<HTMLHRElement>) => <hr className="my-4 md:my-8" {...props} />,
  table: ({ className, ...props }: React.TableHTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 w-full overflow-y-auto">
      <table className={cx("w-full", className)} {...props} />
    </div>
  ),
  tr: ({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr className={cx("even:bg-muted m-0 border-t p-0", className)} {...props} />
  ),
  th: ({ className, ...props }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th
      className={cx("border px-4 py-2 text-left font-bold [&[align=center]]:text-center [&[align=right]]:text-right", className)}
      {...props}
    />
  ),
  td: ({ className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className={cx("border px-4 py-2 text-left [&[align=center]]:text-center [&[align=right]]:text-right", className)} {...props} />
  ),
  pre: ({ className, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
    <pre className={cx("mb-4 mt-6 overflow-x-auto rounded-lg p-4 text-xs", className)} {...props} />
  ),
  code: ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) => (
    <code className={cx("relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm", className)} {...props} />
  )
}

const getMDXComponent = (content: string) => {
  // eslint-disable-next-line @typescript-eslint/no-implied-eval
  const fn = new Function(content)
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
  return fn({ ...runtime }).default
}

type MdxProps = {
  content?: string
}

const MDX = ({ content }: Readonly<MdxProps>) => {
  if (!content) return null

  const MdxComponent = getMDXComponent(content)

  return <MdxComponent components={components} />
}

export { MDX }
