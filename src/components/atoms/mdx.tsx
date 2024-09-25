import * as runtime from 'react/jsx-runtime'

const components = {}

function getMDXComponent(content: string) {
  // eslint-disable-next-line sonarjs/code-eval, no-new-func
  const fn = new Function(content)
  return fn({ ...runtime }).default
}

type MdxProps = {
  content?: string
}

export function MDX({ content }: MdxProps) {
  if (!content) {
    return null
  }

  const MdxComponent = getMDXComponent(content)

  return <MdxComponent components={components} />
}
