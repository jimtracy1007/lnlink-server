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
    "object-curly-newline": ["error", {
      ObjectPattern: {
        multiline: true,
        minProperties: 3,
        consistent: true,
      },
      ObjectExpression: {
        multiline: true,
        minProperties: 3,
        consistent: true,
      },
      ImportDeclaration: {
        multiline: true,
        minProperties: 3,
        consistent: true,
      },
      ExportDeclaration: {
        multiline: true,
        minProperties: 3,
        consistent: true,
      },
    }],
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
