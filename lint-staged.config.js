module.exports = {
  "*.{js,jsx,ts,tsx}": ['eslint "src" --fix --max-warnings 0 --report-unused-disable-directives-severity warn'],
  "**/*.ts?(x)": ["tsc --noEmit --pretty"],
  "*.{json,yaml,md}": ["prettier --write"]
}
