import { Fragment, jsx, jsxs } from 'react/jsx-runtime'

const sharedComponents = {
  // Add your global components here
}

function getMDXComponent(code: string) {
  // eslint-disable-next-line sonarjs/code-eval, no-new-func
  const fn = new Function(code)
  return fn({ Fragment, jsx, jsxs }).default
}

interface MDXProps {
  code: string
  components?: Record<string, React.ComponentType>
}

export const Mdx = ({ code, components }: MDXProps) => {
  if (!code) {
    return null
  }

  const MdxComponent = getMDXComponent(code)

  return <MdxComponent components={{ ...sharedComponents, ...components }} />
}
