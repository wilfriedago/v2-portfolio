import { createHmac } from "crypto"

interface Author {
  name: string
  email?: string
  url?: string
  contribution?: string
}

// Example input: "[John Doe](https://example.com) - https://example.com/avatar.png - description"

export const parseAuthor = (input: string): Author => {
  const parts = input.split(/\s*-\s*/) // Split the input string by '-'

  if (!parts[0] || !parts[1] || !parts[2]) throw new Error("Invalid input format")

  const infos = parts[0].trim()
  const email = parts[1].trim()
  const contribution = parts[2].trim()

  // Extract url and picture from infos using regular expressions
  const nameMatch = /\[(.*?)\]/.exec(infos)
  const urlMatch = /\((.*?)\)/.exec(infos)

  return {
    name: nameMatch?.[1] ? nameMatch[1].trim() : "",
    email,
    contribution,
    url: urlMatch?.[1] ? urlMatch[1].trim() : undefined
  }
}

export const capitalizeSlug = (slug: string): string => {
  // Replace "-" and "_" with spaces
  const stringWithSpaces = slug.replace(/[-_]/g, " ")

  // Split the string into an array of words
  const words = stringWithSpaces.split(" ")

  // Capitalize the first letter of each word
  const capitalizedWords = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1))

  // Join the capitalized words back into a string
  return capitalizedWords.join(" ")
}

export const toHex = (arrayBuffer: ArrayBuffer) => {
  return Array.prototype.map.call(new Uint8Array(arrayBuffer), (n: number) => n.toString(16).padStart(2, "0")).join("")
}

export const getOGToken = (id: string) => {
  const hmac = createHmac("sha256", process.env.OG_SIGN_SECRET!)
  hmac.update(JSON.stringify({ id }))
  return hmac.digest("hex")
}
