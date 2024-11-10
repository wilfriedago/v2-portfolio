type TagPageProps = {
  params: Promise<{ tag: string }>
}

export default async function TagPage({ params }: TagPageProps) {
  const { tag } = await params

  return (
    <h1>
      Tag:
      {tag}
    </h1>
  )
}
