import antfu from "@antfu/eslint-config"

export default antfu({
  typescript: false,
  jsonc: false,
  yaml: false,
  stylistic: {
    indent: 2,
    quotes: "double",
  },
  rules: {
    "no-console": "off",
    "node/prefer-global/process": "off",
    "jsdoc/check-param-names": "off",
  },
  ignores: [
    "*.d.ts",
    "*.json",
    "*.jsonc",
    "*.yaml",
    "*.yml",
    "*.md",
    "*.html",
    "*.svg",
    "*.css",
    "*.less",
    "*.scss",
  ],
})
