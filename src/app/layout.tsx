import "@/styles/tailwind.scss";

import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";

import { Footer } from "@/components/footer";
import { cx } from "@/utils/cx";

import { inter, jetbrainsMono } from "./fonts";

export const metadata: Metadata = {
  title: "Wilfried AGO - Full-stack Software Engineer",
  description:
    "I'm a passionate and creative full-stack software engineer from Benin 🇧🇯. Visit my website to learn more about me and my projects"
};

export default function RootLayout({ children }: React.PropsWithChildren) {
  return (
    <html lang="en" className={cx(inter.variable, jetbrainsMono.variable)} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableColorScheme enableSystem>
          <div className="fixed inset-0 flex justify-center sm:px-8">
            <div className="flex w-full max-w-7xl lg:px-8">
              <div className="w-full bg-white ring-1 ring-zinc-100 dark:bg-zinc-900 dark:ring-zinc-300/20">
                <div className="relative">
                  {/* <Header /> */}
                  <main>{children}</main>
                  <Footer />
                </div>
              </div>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
