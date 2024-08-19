const buildEslintCommand = (filenames) =>
  `next lint --fix --strict --max-warnings 0 --report-unused-disable-directives-severity warn --file ${filenames.join(" --file ")}`

const config = {
  "*.{js,jsx,ts,tsx}": [buildEslintCommand],
  "*.{json,yaml,md}": ["prettier --check"]
}

export default config
