interface Author {
  avatarUrl?: string;
  fullName?: string;
  summary?: string;
  website?: string;
}

// Example input: "[John Doe](https://example.com) - https://example.com/avatar.png - Summary"

export const parseAuthor = (input: string): Author => {
  const parts = input.split(/\s*-\s*/); // Split the input string by '-'

  if (!parts[0] || !parts[1] || !parts[2]) throw new Error("Invalid input format");

  const infos = parts[0].trim();
  const avatarUrl = parts[1].trim();
  const summary = parts[2].trim();

  // Extract website and picture from infos using regular expressions
  const fullNameMatch = infos.match(/\[(.*?)\]/);
  const websiteMatch = infos.match(/\((.*?)\)/);

  return {
    avatarUrl,
    fullName: fullNameMatch?.[1] ? fullNameMatch[1].trim() : undefined,
    summary,
    website: websiteMatch?.[1] ? websiteMatch[1].trim() : undefined
  };
};

export const capitalizeSlug = (slug: string): string => {
  // Replace "-" and "_" with spaces
  const stringWithSpaces = slug.replace(/[-_]/g, " ");

  // Split the string into an array of words
  const words = stringWithSpaces.split(" ");

  // Capitalize the first letter of each word
  const capitalizedWords = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1));

  // Join the capitalized words back into a string
  return capitalizedWords.join(" ");
};
