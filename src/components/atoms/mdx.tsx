/* eslint-disable react/static-components, sonarjs/code-eval, ts/no-unsafe-return -- Velite emits executable MDX component code at build time. */
import * as runtime from 'react/jsx-runtime'

const sharedComponents = {
  // Add your global components here
}

function getMDXComponent(code: string): React.ComponentType<{ components?: Record<string, React.ComponentType> }> {
  // eslint-disable-next-line ts/no-implied-eval, no-new-func
  const fn = new Function(code)
  // eslint-disable-next-line ts/no-unsafe-call, ts/no-unsafe-member-access
  return fn({ ...runtime }).default
}

type MDXProps = {
  code: string
  components?: Record<string, React.ComponentType>
}

export function Mdx({ code, components }: MDXProps) {
  'use no memo'

  if (!code) {
    return null
  }

  const MdxComponent = getMDXComponent(code)

  return <MdxComponent components={{ ...sharedComponents, ...components }} />
}
