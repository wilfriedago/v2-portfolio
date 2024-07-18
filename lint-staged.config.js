module.exports = {
  "*.{js,jsx,ts,tsx}": ["eslint --max-warnings 0 --report-unused-disable-directives-severity warn"],
  "**/*.ts?(x)": ["tsc --noEmit --pretty"],
  "*.{json,yaml,md}": ["prettier --check"]
}
