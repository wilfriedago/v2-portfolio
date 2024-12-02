type TagPageProps = NextPageProps<{ slug: string }>

export default async function TagPage({ params }: TagPageProps) {
  const { slug } = await params

  return (
    <h1>
      Tag:
      {slug}
    </h1>
  )
}
