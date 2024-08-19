import { ImageResponse } from "next/og"

import { toHex } from "@/utils/string"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const id = searchParams.get("id")
  const token = searchParams.get("token")

  const key = crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode("my_secret"),
    {
      name: "HMAC",
      hash: { name: "SHA-256" }
    },
    false,
    ["sign"]
  )

  const verificationToken = toHex(await crypto.subtle.sign("HMAC", await key, new TextEncoder().encode(JSON.stringify({ id }))))

  if (token !== verificationToken) {
    return new Response("Invalid token.", { status: 401 })
  }

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#fff",
          fontSize: 32,
          fontWeight: 600
        }}>
        <svg width="75" viewBox="0 0 75 65" fill="#000" style={{ margin: "0 75px" }}>
          <path d="M37.59.25l36.95 64H.64l36.95-64z" />
        </svg>
        <div style={{ marginTop: 40 }}>Hello, World</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      emoji: "noto",
      debug: process.env.NODE_ENV === "development"
    }
  )
}
