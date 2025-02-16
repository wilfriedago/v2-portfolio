import * as runtime from 'react/jsx-runtime'

const sharedComponents = {
  // Add your global components here
}

function getMDXComponent(code: string) {
  // eslint-disable-next-line ts/no-implied-eval, no-new-func, sonarjs/code-eval
  const fn = new Function(code)
  // eslint-disable-next-line ts/no-unsafe-return, ts/no-unsafe-call, ts/no-unsafe-member-access
  return fn({ ...runtime }).default
}

type MDXProps = {
  code: string
  components?: Record<string, React.ComponentType>
}

export const Mdx = ({ code, components }: MDXProps) => {
  if (!code) {
    return null
  }

  // eslint-disable-next-line ts/no-unsafe-assignment
  const MdxComponent = getMDXComponent(code)

  return <MdxComponent components={{ ...sharedComponents, ...components }} />
}
