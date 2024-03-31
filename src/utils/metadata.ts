import type { Metadata } from "next";
import type { TemplateString } from "next/dist/lib/metadata/types/metadata-types";

interface BaseMetadata {
  title: string | TemplateString;
  description: string;
  absoluteUrl?: string;
  article?: boolean;
  keywords?: string | Array<string> | null;
}

export const defaultMetadata: Metadata = {
  title: "Wilfried K. AGO",
  description:
    "I'm a passionate and creative full-stack software engineer from Benin 🇧🇯. Visit my website to learn more about me and my projects",
  keywords: "Wilfried AGO, Wilfried K. AGO, Wilfried K. AGO's personal website"
};

export const generateMetadata = (baseMetadata: BaseMetadata): Metadata => {
  return {
    title: baseMetadata.title ?? defaultMetadata.title,
    description: baseMetadata.description ?? defaultMetadata.description,
    keywords: baseMetadata.keywords ?? defaultMetadata.keywords,
    authors: [{ name: "Wilfried AGO", url: "https://wilfriedago.dev" }],
    openGraph: {
      type: baseMetadata.article ? "article" : "website",
      title: baseMetadata.title ?? defaultMetadata.title,
      description: baseMetadata.description ?? defaultMetadata.description,
      url: baseMetadata.absoluteUrl ?? "https://wilfriedago.dev",
      countryName: "Benin",
      locale: "en_US",
      alternateLocale: "fr_FR",
      emails: ["wilfriedago@pm.me"]
    },
    twitter: {
      title: baseMetadata.title ?? defaultMetadata.title,
      description: baseMetadata.description ?? defaultMetadata.description,
      creator: "@wilfriedago_",
      site: "@wilfriedago",
      card: "summary_large_image"
    },
    metadataBase: new URL("https://wilfriedago.dev")
  };
};
